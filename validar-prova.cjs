const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const src = name => fs.readFileSync(new URL(name, 'file://' + __dirname + '/'), 'utf8');
const bankCode=src('questoes.js');
const appCode=src('app.js');
const key='prova-keity-dados-v1';
const state=(disk)=>JSON.parse(disk[key]);
const numeric=(s)=>Number(s.replace(/[^\d.,-]/g,'').replace(/\./g,'').replace(',','.'));
function boot(disk={},clock=1000){
  let appListener, homeListener, timer;
  const root={innerHTML:'',addEventListener:(_e,cb)=>appListener=cb};
  const home={addEventListener:(_e,cb)=>homeListener=cb};
  const ctx=vm.createContext({Date:class extends Date { static now(){return clock;} },
    document:{getElementById:id=>id==='app'?root:id==='homeBtn'?home:id==='cronometro'?{}:{value:''}},
    localStorage:{getItem:k=>disk[k]??null,setItem:(k,v)=>disk[k]=v},
    confirm:()=>true,setInterval:cb=>{timer=cb;},scrollTo:()=>{}});
  ctx.window=ctx;
  vm.runInContext(bankCode,ctx);vm.runInContext(appCode,ctx);
  return {root, bank:Array.from(ctx.BANCO_QUESTOES), click:(action,choice)=>appListener({target:{closest:()=>({dataset:{action,choice}})}}),home:()=>homeListener(),timer:()=>timer()};
}
test('224 questões únicas, comentários e alternativas plausíveis sem atalho de ordenação',()=>{
 const {bank}=boot();
 assert.equal(bank.length,224);
 assert.equal(new Set(bank.map(q=>q.id)).size,224);
 assert.equal(new Set(bank.map(q=>q.enunciado+'|'+q.texto+'|'+q.tema)).size,224);
 assert.equal(bank.filter(q=>q.area==='Português').length,112);
 assert.equal(bank.filter(q=>q.evidencia==='tema-documentado').length,184);
 for(const q of bank){
  assert.equal(new Set(q.alternativas).size,4,q.id); assert.ok(q.correta>=0&&q.correta<4&&q.explicacao.trim(),q.id);
  if(q.nivel)assert.equal(q.notas.length,4,q.id);
 }
 const ranks=[0,0,0,0];
 for(const q of bank.filter(q=>q.area==='Matemática'&&!q.nivel)){
  const opts=Array.from(q.alternativas,numeric);
  ranks[[...opts].sort((a,b)=>a-b).indexOf(opts[q.correta])]++;
 }
 assert.ok(Math.max(...ranks)<=60,JSON.stringify(ranks));
 assert.ok(ranks.every(n=>n>0),JSON.stringify(ranks));
 console.log('Distribuição do valor correto por ordem crescente:',ranks);
});
test('seleção com blocos, proteção do gabarito e mistura de dificuldade',()=>{
 const disk={}, b=boot(disk), lookup=Object.fromEntries(b.bank.map(q=>[q.id,q]));
 for(let i=0;i<25;i++){
  b.click('simulado'); const qs=state(disk).simuladoEmAndamento.ids.map(id=>lookup[id]);
  assert.equal(new Set(qs.map(q=>q.id)).size,40);
  assert.ok(qs.slice(0,20).every(q=>q.area==='Português'));
  assert.ok(qs.slice(20).every(q=>q.area==='Matemática'));
  assert.equal(qs.filter(q=>q.nivel).length,15);
  assert.ok(qs.slice(0,3).every(q=>q.texto===qs[0].texto));
  assert.doesNotMatch(b.root.innerHTML,/Entenda as alternativas|consultar prova histórica/);
 }
});
test('Persistência simulada: respostas, posição, relógio e correção depois de recarregar',()=>{
 const disk={}, first=boot(disk,1000);
 first.click('simulado'); first.click('escolher',2); first.click('proxima');
 const saved=state(disk).simuladoEmAndamento;
 const second=boot(disk,61000);
 assert.match(second.root.innerHTML,/Continuar simulado/);
 second.click('retomar'); assert.match(second.root.innerHTML,/Questão 2 de 40/);
 assert.match(second.root.innerHTML,/02:59:00/);
 second.click('anterior');assert.match(second.root.innerHTML,/aria-pressed="true"/);
 second.click('entregar');assert.equal(state(disk).simuladoEmAndamento,undefined);
 assert.equal(state(disk).simulados.length,1);assert.equal(state(disk).simulados[0].respostas[saved.ids[0]],2);
 assert.match(second.root.innerHTML,/Correção comentada/);
 const third=boot(disk); third.click('ultimo');third.click('correcaoUltima');third.click('alternarCorrecao');
 assert.equal((third.root.innerHTML.match(/class="reviewItem"/g)||[]).length,40);
});
test('tempo esgotado durante suspensão não autoriza resposta extra',()=>{
 const disk={}, a=boot(disk); a.click('simulado'); a.click('escolher',1);
 const b=boot(disk,181*60*1000);b.click('retomar');
 assert.match(b.root.innerHTML,/Resultado do simulado/);
 assert.equal(Object.keys(state(disk).simulados[0].respostas).length,1);
 assert.equal(state(disk).simuladoEmAndamento,undefined);
});
test('histórico antigo e favoritas continuam disponíveis; notas antigas identificadas',()=>{
 const disk={[key]:JSON.stringify({tentativas:{P001:{correta:true}},favoritos:['M001'],simulados:[{certas:20,total:40,em:1000}]})};
 const b=boot(disk);b.click('ultimo');assert.match(b.root.innerHTML,/edição anterior/);
 b.home();assert.match(b.root.innerHTML,/Estudar favoritas \(1\)/);assert.match(b.root.innerHTML,/1 \/ 224/);
});
