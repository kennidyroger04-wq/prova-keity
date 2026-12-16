/* Interface mobile-first sem dependências externas; progresso apenas neste navegador. */
(function(){
"use strict";
const banco=Array.isArray(window.BANCO_QUESTOES)?window.BANCO_QUESTOES:[];
const root=document.getElementById("app");
const home=document.getElementById("homeBtn");
const chave="prova-keity-dados-v1";
const edicao=2, duracaoProva=180*60*1000;
let gravacaoOk=true;
const safe=(s)=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function load(){try{const d=JSON.parse(localStorage.getItem(chave));return d&&typeof d==="object"?d:{tentativas:{},favoritos:[],simulados:[]};}catch(e){return {tentativas:{},favoritos:[],simulados:[]};}}
let store=load();store.tentativas=store.tentativas||{};store.favoritos=store.favoritos||[];store.simulados=store.simulados||[];
let tela="inicio",tipoSetup="Português",sessao=null,resultado=null;
const list=(arr)=>arr.map(x=>x.id);
const byId=(id)=>banco.find(q=>q.id===id);
const count=(fn)=>banco.filter(fn).length;
const shuffle=(arr)=>{const a=[...arr];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const save=()=>{try{localStorage.setItem(chave,JSON.stringify(store));gravacaoOk=true;}catch(e){gravacaoOk=false;}};
function provaSalva(){
 const d=store.simuladoEmAndamento;
 if(!d||d.edicao!==edicao||d.tipo!=="simulado"||d.duracao!==duracaoProva||!Number.isFinite(d.iniciada)||!Number.isInteger(d.pos)||d.pos<0||d.pos>=40||!Array.isArray(d.ids)||d.ids.length!==40||new Set(d.ids).size!==40||!d.ids.every(byId)||!d.respostas||typeof d.respostas!=="object"||Array.isArray(d.respostas))return null;
 if(!Object.entries(d.respostas).every(([id,n])=>d.ids.includes(id)&&Number.isInteger(n)&&n>=0&&n<4))return null;
 return d;
}
function checkpoint(){
 if(sessao?.tipo!=="simulado")return;
 store.simuladoEmAndamento=sessao;
 save();
}
function comentarios(q){return '<p>'+h(q.explicacao)+'</p>'+(q.notas?'<details class="alt-notes"><summary>Entenda as alternativas</summary><ul>'+q.notas.map((nota,i)=>'<li><strong>'+["A","B","C","D"][i]+') '+h(q.alternativas[i])+'</strong> '+h(nota)+'</li>').join("")+'</ul></details>':"");}
function passagem(q){return q.texto?'<div class="passage">'+h(q.texto)+'</div>':"";}
const h=(s)=>safe(s);
function stats(){const tent=Object.entries(store.tentativas);return {feitas:tent.length,certas:tent.filter(([id,v])=>v.correta).length,erradas:tent.filter(([id,v])=>!v.correta).length};}
function button(text,action,cls,extra){return '<button type="button" class="btn '+(cls||"")+'" data-action="'+h(action)+'" '+(extra||"")+'>'+h(text)+'</button>';}
function cabeca(title,sub){return '<section class="section-title"><h2>'+h(title)+'</h2></section>'+(sub?'<p class="muted small">'+h(sub)+'</p>':"");}
function miniCard(ico,title,sub,acao){return '<button class="card action" data-action="'+h(acao)+'"><span class="sym">'+ico+'</span><div><h3>'+h(title)+'</h3><p>'+h(sub)+'</p></div><span class="arrow">Começar →</span></button>';}
function voltar(){checkpoint();tela="inicio";sessao=null;resultado=null;render();}
function renderInicio(){
const s=stats(),pct=Math.round(s.feitas/banco.length*100),taxa=s.feitas?Math.round(s.certas/s.feitas*100):0;
root.innerHTML='<div class="hero"><span class="eyebrow">Sua preparação começa aqui</span><h1>Estude o que importa.</h1><p>224 exercícios autorais: temas de provas anteriores e reforço do edital.</p><div class="hero-stat"><div><strong>112</strong><br><span>Português</span></div><div><strong>112</strong><br><span>Matemática e Lógica</span></div><div><strong>40</strong><br><span>questões no simulado</span></div></div></div>'
+(provaSalva()?'<div class="card resume"><strong>Você tem um simulado guardado</strong><p class="muted small">'+Object.keys(provaSalva().respostas).length+' de 40 respondidas. O relógio continua contando fora da tela.</p>'+button("Continuar simulado","retomar","primary")+'</div>':"")
+(!gravacaoOk?'<p class="note">Não consegui salvar no navegador. Use uma aba normal do Safari e mantenha a página aberta até entregar.</p>':"")
+cabeca("Escolha como estudar")
+'<div class="grid2">'+miniCard("📖","Português","Interpretação, gramática e sintaxe.","setupPort")+miniCard("🔢","Matemática e Lógica","Contas, geometria, funções e problemas.","setupMat")+miniCard("⏱️","Simulado de prova","40 questões, 3 horas. Sem gabarito até entregar.","simulado")+miniCard("🔁","Revisar erros","Repetir o que você errou.","erros")+'</div>'
+'<div class="stack" style="margin-top:12px">'+button("🎯 Treino Foco IGECS — 40 questões","foco","primary")+button("🔎 Ver provas reais e fontes verificadas","fontes","secondary")+'</div>'
+cabeca("Seu progresso")
+'<div class="card"><div class="summary-row"><span>Questões já respondidas</span><strong>'+s.feitas+' / '+banco.length+'</strong></div><div class="bar"><span style="width:'+pct+'%"></span></div><div class="grid2"><div><div class="kpi">'+taxa+'%</div><div class="kpi-sub">acerto nas últimas respostas</div></div><div><div class="kpi">'+s.erradas+'</div><div class="kpi-sub">questões para revisar</div></div></div></div>'
+cabeca("Mais opções")
+'<div class="stack">'+button("Explorar as 224 questões","biblioteca","secondary")+button("Estudar favoritas ("+store.favoritos.length+")","favoritas")+button("Ver último simulado","ultimo","")+'</div>'
+'<p class="note" style="margin-top:16px">As 224 questões são inéditas. A etiqueta “tema documentado” significa apenas que o assunto apareceu em prova da banca; não é uma questão oficial. O progresso fica salvo neste navegador.</p>';
}
function renderSetup(){
const temaList=[...new Set(banco.filter(q=>q.area===tipoSetup).map(q=>q.tema))].sort((a,b)=>a.localeCompare(b,"pt-BR"));
root.innerHTML=cabeca(tipoSetup==="Português"?"Treinar Português":"Treinar Matemática e Lógica","Escolha um assunto ou estude uma seleção variada de questões.")
+'<div class="card"><div class="selectrow"><div><label for="tema">Assunto</label><select id="tema"><option value="">Todos os assuntos</option>'+temaList.map(t=>'<option value="'+h(t)+'">'+h(t)+'</option>').join("")+'</select></div><div><label for="quant">Número de questões</label><select id="quant"><option value="10">10 questões</option><option value="20" selected>20 questões</option><option value="40">40 questões</option><option value="0">Todas as disponíveis</option></select></div></div><div style="margin-top:14px"><label for="filtro">Base dos assuntos</label><select id="filtro"><option value="todos" selected>Todo o banco, incluindo reforço do edital</option><option value="confirmados">Só temas documentados em provas do IGECS</option></select></div><div class="controls">'+button("Iniciar treinamento","iniciar","primary")+button("Voltar ao início","inicio")+'</div></div>'
+'<p class="note" style="margin-top:12px">As perguntas do aplicativo são autorais. Veja a marcação de evidência e o link para a prova histórica correspondente a cada assunto. Assuntos menos documentados ficam disponíveis no modo “Todos”.</p>';
}
function iniciaTreino(lista,nome,limite){if(!lista.length){root.innerHTML='<div class="card"><h2>Sem questões disponíveis</h2><p class="muted">Responda algumas perguntas primeiro ou escolha outro assunto.</p>'+button("Voltar","inicio","primary")+'</div>';return;}
  const ids=shuffle(list(lista)).slice(0,limite&&limite>0?limite:lista.length);sessao={tipo:"treino",nome,ids,pos:0,respostas:{},iniciada:Date.now()};tela="questao";render();
}
function variar(questoes,quant){
 const grupos={};
 for(const q of shuffle(questoes))(grupos[q.tema]??=[]).push(q);
 const escolhidas=[], chaves=shuffle(Object.keys(grupos));
 while(escolhidas.length<quant){let houve=false;
  for(const k of chaves){const q=grupos[k].pop();if(q){escolhidas.push(q);houve=true;}if(escolhidas.length===quant)break;}
  if(!houve)break;
 }
 return escolhidas;
}
function iniciaSimulado(){
 if(provaSalva()&&!window.confirm("Já há um simulado guardado. Quer descartá-lo e iniciar outro?"))return;
 const portugues=banco.filter(q=>q.area==="Português");
 const matematica=banco.filter(q=>q.area==="Matemática");
 const textos=[...new Set(portugues.filter(q=>q.nivel&&q.texto).map(q=>q.texto))];
 const texto=shuffle(textos)[0];
 const leitura=portugues.filter(q=>q.nivel&&q.texto===texto);
 const gramatica=variar(portugues.filter(q=>q.nivel&&!q.texto),4);
 const baseP=variar(portugues.filter(q=>!q.nivel&&!q.texto),20-leitura.length-gramatica.length);
 const p=leitura.concat(shuffle(gramatica.concat(baseP)));
 const aplicacao=variar(matematica.filter(q=>q.nivel),8);
 const m=shuffle(aplicacao.concat(variar(matematica.filter(q=>!q.nivel),20-aplicacao.length)));
 sessao={edicao,tipo:"simulado",nome:"Simulado de prova",ids:list(p.concat(m)),pos:0,respostas:{},iniciada:Date.now(),duracao:duracaoProva};
 checkpoint();tela="questao";render();
}
function retomar(){
 const d=provaSalva();if(!d)return voltar();
 sessao=d;tela="questao";if(Date.now()>=d.iniciada+d.duracao)return termina();render();
}
function ordem(){return sessao&&sessao.ids?sessao.ids.map(id=>byId(id)).filter(Boolean):[];}
function tempo(){if(!sessao||sessao.tipo!=="simulado")return "";const restante=Math.max(0,sessao.iniciada+sessao.duracao-Date.now());const min=Math.floor(restante/60000),sec=Math.floor(restante/1000)%60;return String(Math.floor(min/60)).padStart(2,"0")+":"+String(min%60).padStart(2,"0")+":"+String(sec).padStart(2,"0");}
function renderQuestao(){
  if(!sessao)return voltar();const q=byId(sessao.ids[sessao.pos]);if(!q)return voltar();
  const respondida=sessao.respostas[q.id],isExam=sessao.tipo==="simulado",has=typeof respondida==="number",fav=store.favoritos.includes(q.id);
  const progress=(sessao.pos+1)/sessao.ids.length*100;
  const op=q.alternativas.map((a,i)=>{const selected=has&&respondida===i;
    const correct=!isExam&&has&&i===q.correta,wrong=!isExam&&selected&&i!==q.correta;
    const cls=[selected?"selected":"",correct?"correct":"",wrong?"wrong":""].join(" ");
    return '<button class="option '+cls+'" data-action="escolher" data-choice="'+i+'" '+(!isExam&&has?"disabled":"")+' aria-pressed="'+(selected?"true":"false")+'"><span class="letter">'+["A","B","C","D"][i]+'</span><span>'+h(a)+'</span></button>';}).join("");
  root.innerHTML='<div class="quiz-head"><div><span class="pill">'+h(q.area)+'</span> <small>'+h(q.tema)+'</small></div><small>'+(isExam?'Tempo <strong id="cronometro">'+tempo()+'</strong>':'Treino comentado')+'</small></div>'
  +'<div class="bar"><span style="width:'+progress+'%"></span></div>'
  +(isExam?"":'<div class="note" style="margin:8px 0 12px">'+(q.evidencia==="tema-documentado"?"✓ Assunto comprovado em prova anterior do IGECS; exercício autoral.":"⚠ Assunto previsto no edital, sem confirmação nesta amostra histórica; exercício autoral.")+'</div>')
  +'<div class="row between"><span class="meta">Questão '+(sessao.pos+1)+' de '+sessao.ids.length+' · '+h(q.id)+'</span><span class="meta">'+Object.keys(sessao.respostas).length+' respondidas</span></div>'
  +'<div class="card" style="margin-top:12px">'+passagem(q)
  +'<div class="question">'+h(q.enunciado)+'</div><div class="options">'+op+'</div>'
  +(!isExam&&has?'<div class="feedback '+(respondida===q.correta?"ok":"bad")+'"><strong>'+(respondida===q.correta?"✓ Você acertou!":"Resposta correta: "+["A","B","C","D"][q.correta]+") "+h(q.alternativas[q.correta]))+'</strong>'+comentarios(q)+'</div>':"")
  +'<div class="controls">'+button(fav?"★ Favorita":"☆ Favoritar","favoritar","")+button("← Anterior","anterior","",sessao.pos===0?"disabled":"")+
  button(sessao.pos===sessao.ids.length-1?(isExam?"Entregar simulado":"Ver resultado"):"Próxima →","proxima","primary")+'</div>'
  +(isExam?'<p class="muted small">O gabarito e as explicações aparecem apenas depois de entregar o simulado.</p>':'<p class="muted small">No treino, selecione uma resposta para receber a explicação; depois avance.</p>')
  +(!isExam&&q.referencia?'<p class="meta">Referência sobre o assunto: <a href="'+h(q.referencia)+'" rel="noopener noreferrer" target="_blank">consultar prova histórica ou correção em vídeo ↗</a>. A questão acima não foi retirada dessa fonte.</p>':'')
  +'</div>'+(isExam?'<p class="note">'+(gravacaoOk?"Respostas salvas neste navegador. O relógio continua se você sair.":"Não foi possível salvar. Mantenha esta página aberta.")+'</p><div class="controls">'+button("Entregar agora","entregar","secondary")+button("Voltar ao início","inicio","ghost")+'</div>':'<div class="controls">'+button("Sair para o início","inicio","ghost")+'</div>');
}
function marcaResposta(n){
 if(!sessao||tela!=="questao"||!Number.isInteger(n)||n<0||n>3)return;
 if(sessao.tipo==="simulado"&&Date.now()>=sessao.iniciada+sessao.duracao)return termina();
 const id=sessao.ids[sessao.pos],q=byId(id);
 if(sessao.tipo==="treino"&&typeof sessao.respostas[id]==="number")return;
 sessao.respostas[id]=n;checkpoint();
 if(sessao.tipo==="treino"){store.tentativas[id]={correta:n===q.correta,escolha:n,em:Date.now()};save();}
 renderQuestao();
}
function termina(){
 if(!sessao)return;
 const qs=ordem(),res=sessao.respostas,feitas=qs.filter(q=>typeof res[q.id]==="number"),certas=feitas.filter(q=>res[q.id]===q.correta),erros=feitas.filter(q=>res[q.id]!==q.correta),vazias=qs.filter(q=>typeof res[q.id]!=="number");
 if(sessao.tipo==="simulado"){for(const q of feitas)store.tentativas[q.id]={correta:res[q.id]===q.correta,escolha:res[q.id],em:Date.now()};delete store.simuladoEmAndamento;store.simulados.unshift({edicao,em:Date.now(),certas:certas.length,total:qs.length,ids:list(qs),respostas:{...res}});store.simulados=store.simulados.slice(0,15);save();}
 resultado={tipo:sessao.tipo,questoes:qs,respostas:{...res},certas,erros,vazias};tela="resultado";sessao=null;render();
}
function renderResultado(){
 const r=resultado;if(!r)return voltar();const isExam=r.tipo==="simulado",n=r.questoes.length,certas=r.certas.length;
 const percent=n?Math.round(certas/n*100):0;const math=r.questoes.filter(q=>q.area==="Matemática"),port=r.questoes.filter(q=>q.area==="Português");
 const cp=port.filter(q=>r.respostas[q.id]===q.correta).length,cm=math.filter(q=>r.respostas[q.id]===q.correta).length;
 let out='<div class="card result"><span class="eyebrow" style="color:#426b97">Treinamento concluído</span><h2>'+ (isExam?"Resultado do simulado":"Resultado do treino")+'</h2><div class="kpi">'+(isExam?(certas*2.5).toLocaleString("pt-BR",{maximumFractionDigits:1})+" / 100":certas+" / "+n)+'</div><p>'+percent+'% de acertos • '+r.vazias.length+' sem resposta</p>'
  +'<div class="grid2"><div class="panel">Português<br><strong>'+cp+' / '+port.length+'</strong></div><div class="panel">Matemática<br><strong>'+cm+' / '+math.length+'</strong></div></div>'
  +'<div class="controls" style="justify-content:center">'+button("Voltar ao início","inicio","primary")+button("Revisar os erros","verErrosSessao","secondary")+'</div></div>';
 const revisar=r.erros.concat(r.vazias);
 const exibir=r.todas?r.questoes:revisar;
 out+=cabeca("Correção comentada","Erros e questões em branco: "+revisar.length+".")+button(r.todas?"Mostrar apenas erros e brancas":"Mostrar todas as explicações","alternarCorrecao","secondary");
 if(!revisar.length)out+='<div class="note">Parabéns! Nenhuma questão incorreta neste treino.</div>';
 out+='<div class="card">'+exibir.map(q=>{const esc=r.respostas[q.id],resp=typeof esc==="number"?["A","B","C","D"][esc]+") "+q.alternativas[esc]:"Não respondida";return '<div class="reviewItem"><span class="pill">'+h(q.id)+' · '+h(q.tema)+'</span>'+passagem(q)+'<p><strong>'+h(q.enunciado)+'</strong></p><p>Sua resposta: '+h(resp)+'</p><p><strong>Correta: '+["A","B","C","D"][q.correta]+") "+h(q.alternativas[q.correta])+'</strong></p>'+comentarios(q)+'</div>';}).join("")+'</div>';
 root.innerHTML=out;
}
function renderBiblioteca(){
 const t=stats();root.innerHTML=cabeca("Banco completo","224 exercícios inéditos, organizados por evidência histórica. A prova de Tapiraí não prevê Conhecimentos Específicos.")+
 '<div class="card"><p>Você pode percorrer as <strong>112 questões de Português</strong> e as <strong>112 de Matemática e Lógica</strong>. Os enunciados são autorais; a fonte histórica comprova o tema, não o enunciado nem sua dificuldade. O progresso fica guardado no celular.</p><div class="controls">'+button("Português — 112","bibliotecaPort","primary")+button("Matemática — 112","bibliotecaMat","secondary")+'</div><p class="muted small">A ordem é sorteada para variar a prática. Respondidas até agora: '+t.feitas+'.</p>'+button("Voltar","inicio")+'</div>';
}
function renderFontes(){
 const revisao=[
 ["21","Operações e potência","00:56",56],
 ["22","Horas e segundos","04:00",240],
 ["23","Conversão de unidades","05:52",352],
 ["24","Proporcionalidade","07:39",459],
 ["25","Progressão aritmética","09:05",545],
 ["26","Porcentagem","10:27",627],
 ["27","Juros","11:58",718],
 ["28","Radiciação","14:39",879],
 ["29","Geometria analítica","17:06",1026],
 ["30","Função quadrática","20:17",1217],
 ["31","Ângulos de triângulo","22:38",1358],
 ["32","Ângulos de pentágono","23:40",1420],
 ["33","Volume de cilindro","25:52",1552],
 ["34","Comprimento da circunferência","27:19",1639],
 ["35","Área de figura geométrica","28:34",1714],
 ["36","Sequência numérica","29:49",1789],
 ["37","Sequência de letras","32:18",1938],
 ["38","Equação","35:28",2128],
 ["39","Problema de compras","37:02",2222],
 ["40","Sólidos geométricos","39:01",2341]
 ];

 const confirm=banco.filter(q=>q.evidencia==="tema-documentado").length,extras=banco.length-confirm;
 root.innerHTML=cabeca("Fontes históricas verificadas","Separação transparente entre questões reais, temas confirmados e material autoral.")
 +'<div class="card"><div class="grid2"><div><div class="kpi">'+confirm+'</div><div class="kpi-sub">Exercícios autorais em temas documentados</div></div><div><div class="kpi">'+extras+'</div><div class="kpi-sub">Exercícios só com base no edital</div></div></div></div>'
 +'<p class="note" style="margin-top:12px"><strong>Nenhuma das 224 questões foi copiada de um concurso.</strong> Elas são de treinamento. Para resolver as originais da banca, abra os links históricos abaixo. A comprovação refere-se ao TEMA, não à equivalência de dificuldade, redação ou percentual futuro de cobrança.</p>'
 +'<div class="stack" style="margin-top:14px">'
 +'<div class="card"><strong>IGECS — Câmara de Arujá (2026)</strong><p class="muted small">Questões reais de Português, Matemática e Lógica catalogadas para Auxiliar Administrativo: interpretação, sintaxe, crase, regência, morfologia, porcentagem, geometria, combinatória, probabilidade, funções, MMC e sequências. Prova antiga com 5 alternativas; Tapiraí terá 4.</p><a href="https://www.qconcursos.com/questoes-de-concursos/provas/igecs-2026-camara-de-aruja-sp-auxiliar-administrativo/questoes" target="_blank" rel="noopener noreferrer">Resolver questões originais ↗</a></div>'
 +'<div class="card"><strong>IGECS — Barueri (2024)</strong><p class="muted small">Correção das 20 questões de Matemática e Lógica de Cuidador Social; questões sobre medidas, porcentagem, juros, geometria, PA, funções e sequências.</p><a href="https://www.youtube.com/watch?v=QAgBEJY_jyI" target="_blank" rel="noopener noreferrer">Assistir correção completa ↗</a></div>'
 +'<div class="card"><strong>IGECS — ACS e ACE, Pirapora do Bom Jesus (2026)</strong><p class="muted small">Seleção confirmada da mesma banca e cargos. Diferentemente de Tapiraí, incluiu Conhecimentos Específicos, portanto as questões de saúde dessa seleção NÃO entram neste banco.</p><a href="https://www.igecs.org.br/concursos/publicacoes/MzM%3D/ODA%3D" target="_blank" rel="noopener noreferrer">Ver página oficial ↗</a></div>'
 +'<div class="card"><strong>Tapiraí — edital PSPMT 003/2026</strong><p class="muted small">Anexo II, páginas 27–28: 20 Português e 20 Matemática/Raciocínio Lógico. É essa distribuição que rege nossos simulados; conferir eventuais retificações.</p><a href="https://www.tapirai.sp.gov.br/portal/editais/0/3/718" target="_blank" rel="noopener noreferrer">Abrir edital oficial ↗</a></div>'
 +'</div><details class="card" style="margin-top:14px"><summary style="cursor:pointer;font-weight:750">▶ Abrir as 20 questões reais de Barueri 2024, corrigidas em vídeo</summary><p class="muted small">Cada link abre o vídeo exatamente no momento da questão original correspondente.</p><div class="stack">'+revisao.map(v=>'<a style="padding:8px 0;border-bottom:1px solid #edf1f6" href="https://www.youtube.com/watch?v=QAgBEJY_jyI&t='+v[3]+'s" target="_blank" rel="noopener noreferrer">Questão '+v[0]+' · '+h(v[1])+' ('+v[2]+') ↗</a>').join('')+'</div></details><div class="controls">'+button("Treinar os temas documentados","foco","primary")+button("Voltar","inicio")+'</div>';
}
function render(){
 if(!banco.length){root.innerHTML='<div class="card"><h2>Erro ao carregar questões</h2><p>Verifique a conexão e atualize a página. Se persistir, informe o mantenedor.</p></div>';return;}
 if(tela==="inicio")renderInicio();
 else if(tela==="setup")renderSetup();
 else if(tela==="questao")renderQuestao();
 else if(tela==="resultado")renderResultado();
 else if(tela==="biblioteca")renderBiblioteca();
 else if(tela==="fontes")renderFontes();
}
root.addEventListener("click",function(ev){
 const el=ev.target.closest("button[data-action]");if(!el||el.disabled)return;
 const action=el.dataset.action;
 if(action==="inicio"){voltar();return;}
 if(action==="setupPort"||action==="setupMat"){tipoSetup=action==="setupPort"?"Português":"Matemática";tela="setup";render();}
 else if(action==="iniciar"){const tema=document.getElementById("tema").value,lim=Number(document.getElementById("quant").value);const filtro=document.getElementById("filtro").value;iniciaTreino(banco.filter(q=>q.area===tipoSetup&&(!tema||q.tema===tema)&&(filtro==="todos"||q.evidencia==="tema-documentado")),tipoSetup,lim);}
 else if(action==="simulado"){iniciaSimulado();}
 else if(action==="retomar"){retomar();}
 else if(action==="entregar"){if(sessao&&(Object.keys(sessao.respostas).length===40||window.confirm("Ainda há questões sem resposta. Quer entregar mesmo assim?")))termina();}
 else if(action==="alternarCorrecao"){if(resultado){resultado.todas=!resultado.todas;renderResultado();}}
 else if(action==="correcaoUltima"){
  const v=store.simulados[0];if(!v?.ids||v.edicao!==edicao)return;
  const q=v.ids.map(byId).filter(Boolean), res=v.respostas;
  const feitas=q.filter(x=>Number.isInteger(res[x.id]));
  resultado={tipo:"simulado",questoes:q,respostas:res,certas:feitas.filter(x=>res[x.id]===x.correta),erros:feitas.filter(x=>res[x.id]!==x.correta),vazias:q.filter(x=>!Number.isInteger(res[x.id]))};tela="resultado";render();
 }
 else if(action==="foco"){const p=shuffle(banco.filter(q=>q.area==="Português"&&q.evidencia==="tema-documentado")).slice(0,20);const m=shuffle(banco.filter(q=>q.area==="Matemática"&&q.evidencia==="tema-documentado")).slice(0,20);iniciaTreino(p.concat(m),"Foco IGECS",40);}
 else if(action==="fontes"){tela="fontes";render();}
 else if(action==="biblioteca"){tela="biblioteca";render();}
 else if(action==="bibliotecaPort"||action==="bibliotecaMat"){const a=action==="bibliotecaPort"?"Português":"Matemática";iniciaTreino(banco.filter(q=>q.area===a),a,0);}
 else if(action==="escolher"){marcaResposta(Number(el.dataset.choice));}
 else if(action==="proxima"){if(!sessao)return;if(sessao.pos<sessao.ids.length-1){sessao.pos++;checkpoint();renderQuestao();window.scrollTo({top:0,behavior:"instant"});}else if(sessao.tipo==="simulado"&&Object.keys(sessao.respostas).length<sessao.ids.length){if(window.confirm("Ainda há questões sem resposta. Deseja entregar o simulado mesmo assim?"))termina();}else termina();}
 else if(action==="anterior"){if(sessao&&sessao.pos>0){sessao.pos--;checkpoint();renderQuestao();window.scrollTo(0,0);}}
 else if(action==="favoritar"){if(!sessao)return;const id=sessao.ids[sessao.pos];store.favoritos=store.favoritos.includes(id)?store.favoritos.filter(x=>x!==id):store.favoritos.concat(id);save();renderQuestao();}
 else if(action==="erros"){iniciaTreino(banco.filter(q=>store.tentativas[q.id]&&!store.tentativas[q.id].correta),"Revisar erros",0);}
 else if(action==="favoritas"){iniciaTreino(banco.filter(q=>store.favoritos.includes(q.id)),"Favoritas",0);}
 else if(action==="ultimo"){const v=store.simulados[0];root.innerHTML=v?'<div class="card"><h2>Último simulado</h2><div class="kpi">'+(v.certas*2.5).toLocaleString("pt-BR")+' pontos</div><p>'+v.certas+' de '+v.total+' questões acertadas em '+new Date(v.em).toLocaleDateString("pt-BR")+'.</p>'+(v.edicao===edicao?button("Ver correção","correcaoUltima","secondary"):'<p class="note">Nota da edição anterior à correção das alternativas. Não use como referência.</p>')+button("Voltar","inicio","primary")+'</div>':'<div class="card"><h2>Você ainda não concluiu um simulado.</h2>'+button("Começar um simulado","simulado","primary")+' '+button("Voltar","inicio")+'</div>';}
 else if(action==="verErrosSessao"){if(!resultado)return;iniciaTreino(resultado.erros.concat(resultado.vazias),"Revisão do simulado",0);}
});
home.addEventListener("click",voltar);
setInterval(function(){if(sessao&&sessao.tipo==="simulado"&&tela==="questao"){const el=document.getElementById("cronometro");if(el)el.textContent=tempo();if(Date.now()>=sessao.iniciada+sessao.duracao)termina();}},1000);
render();
})();
