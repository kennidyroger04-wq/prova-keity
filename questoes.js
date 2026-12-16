/* 224 questões inéditas de treino baseadas nas duas disciplinas do Anexo II (Tapiraí PSPMT 003/2026). Material NÃO oficial da banca. */
(function(){
"use strict";
const banco=[];
function add(area,tema,enunciado,alternativas,correta,explicacao,texto){
  if(!Array.isArray(alternativas)||alternativas.length!==4||new Set(alternativas).size!==4||correta<0||correta>3||!explicacao)throw Error("Questão inválida: "+enunciado);
  banco.push({id:(area==="Português"?"P":"M")+String(banco.filter(x=>x.area===area).length+1).padStart(3,"0"),area,tema,enunciado,alternativas,correta,explicacao,texto:texto||""});
}
const textos=[
["Na unidade de saúde do bairro, a equipe passou a organizar palestras curtas antes da abertura dos atendimentos. A ideia não era substituir as consultas, mas orientar os moradores sobre hábitos preventivos. Depois de dois meses, a participação aumentou, sobretudo porque os encontros passaram a ocorrer também aos sábados.",[
["Qual é a ideia central do texto?",["As palestras substituíram as consultas.","A unidade ampliou ações de orientação preventiva.","A unidade deixou de atender nos sábados.","Os moradores rejeitaram as palestras."],1,"A proposta foi ampliar a orientação, não substituir consultas."],
["O que contribuiu para ampliar a participação?",["A suspensão de consultas.","A redução das palestras.","A oferta de encontros aos sábados.","A cobrança de ingresso."],2,"O texto relaciona o aumento de participação aos encontros aos sábados."],
["A expressão 'sobretudo porque' introduz:",["uma razão destacada.","uma oposição.","um exemplo sem relação.","uma hipótese impossível."],0,"'Porque' introduz causa; 'sobretudo' reforça a importância dessa causa."],
["Pode-se concluir que as palestras:",["eram exclusivas para profissionais.","tratavam apenas de medicamentos.","não eram obrigatórias para consultas.","complementavam os atendimentos."],3,"'Não era substituir as consultas' indica caráter complementar."],
["A palavra 'preventivos' refere-se a hábitos que:",["ajudam a evitar problemas.","exigem internação.","são praticados só após uma doença.","dispensam todo cuidado profissional."],0,"Prevenção é agir antes para reduzir riscos."]],
],
["Um grupo de moradores transformou um terreno vazio em horta comunitária. Em vez de comprar adubo industrial em todas as etapas, os participantes passaram a produzir composto com resíduos vegetais. A colheita é dividida entre as famílias, enquanto parte das verduras é doada a uma cozinha solidária.",[
["O texto apresenta principalmente:",["uma disputa por terrenos.","uma iniciativa coletiva de cultivo e partilha.","uma loja de fertilizantes.","o fechamento de uma cozinha."],1,"A horta envolve cultivo, compostagem, divisão e doação."],
["Qual material é utilizado na produção do composto?",["Resíduos vegetais.","Vidro triturado.","Plástico descartável.","Combustível."],0,"O texto menciona expressamente resíduos vegetais."],
["A expressão 'Em vez de' estabelece ideia de:",["finalidade.","consequência.","substituição de uma prática por outra.","condição."],2,"Os moradores trocaram parte do uso de adubo comprado pela compostagem."],
["O uso de 'enquanto' no final expressa:",["oposição absoluta.","ações que coexistem.","uma ordem de proibição.","uma dúvida sobre a doação."],1,"Parte da produção vai às famílias e outra parte à cozinha solidária."],
["Qual informação NÃO aparece no texto?",["O terreno estava vazio.","Há divisão da colheita.","Há doação de verduras.","A horta utiliza irrigação automática."],3,"Não há qualquer menção à irrigação automática."]]
],
["A biblioteca municipal criou um clube de leitura para jovens e adultos. No primeiro mês, os encontros foram pouco frequentados; por isso, a equipe passou a divulgar relatos dos participantes. Aos poucos, novos leitores começaram a aparecer, e o grupo decidiu manter reuniões quinzenais.",[
["Qual dificuldade inicial é mencionada?",["Falta de livros novos.","Pouca frequência aos encontros.","Ausência de espaço físico.","Mudança de endereço."],1,"A baixa presença no primeiro mês motivou a divulgação."],
["A expressão 'por isso' indica:",["causa.","comparação.","consequência.","dúvida."],2,"A divulgação foi consequência da baixa participação."],
["'Quinzenais' significa que as reuniões ocorrem:",["a cada quinze dias.","todos os dias.","uma vez por ano.","a cada três meses."],0,"Quinzenal equivale ao intervalo de aproximadamente quinze dias."],
["O texto permite inferir que a divulgação:",["fechou a biblioteca.","impediu reuniões.","reduziu os livros.","ajudou a atrair novos leitores."],3,"Após a divulgação, a frequência cresceu."],
["A expressão 'Aos poucos' transmite ideia de:",["mudança gradual.","transformação instantânea.","negação.","exclusão."],0,"A chegada de leitores aconteceu de modo progressivo."]]
],
["Uma cooperativa de transporte passou a divulgar horários atualizados de ônibus por meio de painéis nas paradas. Embora os veículos continuassem sujeitos ao trânsito, os passageiros puderam planejar melhor suas viagens. A medida foi bem recebida, mas algumas pessoas pediram informações também em papel.",[
["O benefício destacado é:",["eliminar todos os atrasos.","facilitar o planejamento das viagens.","reduzir a quantidade de linhas.","dispensar os motoristas."],1,"Os painéis tornaram os horários conhecidos, permitindo planejamento."],
["'Embora' introduz uma ideia de:",["adição.","causa.","concessão.","finalidade."],2,"A oração reconhece uma limitação sem anular o benefício."],
["A medida resolveu completamente os atrasos?",["Sim, o trânsito deixou de existir.","Sim, os ônibus ficaram gratuitos.","Não, porque todas as viagens foram suspensas.","Não, os ônibus ainda sofriam efeitos do trânsito."],3,"O texto afirma que veículos continuavam sujeitos ao trânsito."],
["Qual demanda adicional foi feita?",["Informação impressa.","Novas rodovias.","Passagens sem custo.","Fechamento das paradas."],0,"Alguns passageiros solicitaram informações também em papel."],
["O termo 'mas' estabelece relação de:",["explicação.","contraste.","conclusão.","tempo."],1,"A avaliação foi positiva, mas existia uma solicitação complementar."]]
],
["Durante uma campanha de economia de energia, a escola substituiu lâmpadas antigas e orientou os alunos a desligar aparelhos que não estivessem em uso. A direção observou queda no consumo nos meses seguintes. Mesmo assim, explicou que uma comparação mais longa seria necessária para avaliar os resultados.",[
["A atitude da direção revela:",["certeza absoluta sobre a causa da queda.","necessidade de avaliar dados por mais tempo.","desinteresse pela economia.","decisão de abandonar a campanha."],1,"A direção considera a queda positiva, mas pede acompanhamento mais longo."],
["Quais ações foram tomadas?",["Construção de um reservatório.","Compra de computadores para todas as salas.","Troca de lâmpadas e orientação de uso.","Suspensão das atividades."],2,"São as duas medidas citadas no primeiro período."],
["A expressão 'Mesmo assim' equivale, nesse contexto, a:",["entretanto.","portanto.","porque.","desde que."],0,"Introduz ressalva à observação da queda no consumo."],
["O verbo 'observou' está no:",["futuro do presente.","presente.","imperativo.","pretérito perfeito."],3,"'Observou' indica fato concluído no passado."],
["O texto permite afirmar que:",["a campanha reuniu medidas técnicas e educativas.","o consumo aumentou continuamente.","a escola instalou painéis solares.","o resultado foi medido por uma década."],0,"A troca de lâmpadas é técnica e a orientação dos alunos é educativa."]]
],
["A praça central recebeu rampas de acesso e bancos em locais sombreados. A reforma também incluiu placas com letras maiores. Os responsáveis afirmaram que as mudanças buscavam facilitar o uso do espaço por pessoas com diferentes necessidades, sem restringir a circulação dos demais visitantes.",[
["O objetivo principal das mudanças é:",["limitar o acesso aos bancos.","melhorar a acessibilidade e o conforto.","reduzir o espaço público.","privatizar a praça."],1,"Rampas, bancos e placas ampliam o uso por diferentes pessoas."],
["As placas foram alteradas para ter:",["letras menores.","informações em língua estrangeira.","letras maiores.","apenas desenhos."],2,"O texto diz expressamente 'placas com letras maiores'."],
["A expressão 'sem restringir' indica que a reforma:",["não deveria limitar outros visitantes.","seria temporária.","proibiria a entrada de crianças.","retiraria todos os bancos."],0,"A proposta busca inclusão sem excluir demais usuários."],
["Qual item NÃO foi mencionado?",["Rampas.","Bancos.","Placas.","Elevadores."],3,"O texto menciona três estruturas, mas não elevadores."],
["O plural de 'central', quando adjetiva 'praças', é:",["centrals.","centrais.","centraus.","centralis."],1,"Adjetivos terminados em -al geralmente fazem plural em -ais: centrais."]]
],
["Em uma trilha ambiental, novos avisos passaram a indicar a distância até a cachoeira e os cuidados necessários para caminhar com segurança. Os monitores recomendaram que os visitantes levassem água e respeitassem a sinalização. A trilha permaneceu aberta, exceto durante períodos de chuva intensa.",[
["Por que novos avisos foram instalados?",["Para proibir fotografias.","Para orientar distância e segurança.","Para vender água.","Para encerrar a trilha definitivamente."],1,"Os avisos informam distância e cuidados."],
["Em qual condição a trilha não ficava aberta?",["Durante o verão inteiro.","Quando havia poucos visitantes.","Em períodos de chuva intensa.","Às segundas-feiras."],2,"A exceção expressa é chuva intensa."],
["A palavra 'exceto' indica:",["exclusão ou ressalva.","soma.","repetição.","intensidade."],0,"Marca uma situação que não segue a regra geral."],
["Qual recomendação foi feita?",["Não levar nenhum objeto.","Ignorar os avisos.","Andar apenas à noite.","Levar água e respeitar a sinalização."],3,"São as orientações atribuídas aos monitores."],
["A finalidade predominante do texto é:",["informar sobre ações de orientação em uma trilha.","narrar uma disputa entre monitores.","explicar o custo da cachoeira.","divulgar uma competição esportiva."],0,"O texto informa mudanças e recomendações de segurança."]]
],
["Para organizar melhor as compras, uma pequena loja começou a registrar semanalmente os produtos mais procurados. O relatório revelou que a procura por certos itens aumentava antes dos feriados. Com isso, o proprietário passou a ajustar os pedidos, evitando tanto a falta quanto o excesso de mercadorias.",[
["A finalidade do registro semanal era:",["controlar o transporte público.","melhorar o planejamento das compras.","substituir todos os funcionários.","impedir a venda em feriados."],1,"Os registros serviram para ajustar os pedidos."],
["O comportamento identificado foi:",["a procura era sempre igual.","os clientes só compravam à noite.","alguns itens vendiam mais antes dos feriados.","não havia demanda por produtos."],2,"A variação antes dos feriados é expressa no texto."],
["'Com isso' introduz:",["um resultado da análise.","uma contradição sem relação.","uma pergunta.","um fato anterior às anotações."],0,"Após identificar o padrão, o proprietário ajustou os pedidos."],
["Que problemas o ajuste buscava evitar?",["Somente o aumento de salários.","Somente o atraso de entregas.","Somente o pagamento à vista.","Falta e excesso de mercadorias."],3,"A frase final menciona ambos os extremos."],
["O termo 'semanalmente' expressa:",["modo.","frequência temporal.","lugar.","negação."],1,"Indica que o registro ocorre a cada semana."]]
],
["Um curso gratuito ensinou adultos a identificar mensagens falsas na internet. Os instrutores recomendaram verificar a fonte, a data e o contexto antes de compartilhar conteúdos. Ao final, os participantes disseram que passariam a conferir informações recebidas em grupos de mensagens.",[
["O tema central é:",["segurança no trânsito.","verificação de informações digitais.","alimentação escolar.","transporte de mercadorias."],1,"O curso trata de avaliar a confiabilidade de mensagens."],
["Qual atitude foi recomendada?",["Compartilhar tudo rapidamente.","Confiar apenas em títulos.","Conferir fonte, data e contexto.","Excluir todo aplicativo de mensagens."],2,"São exatamente os três elementos apresentados."],
["A expressão 'antes de' indica:",["anterioridade temporal.","oposição.","condição impossível.","semelhança."],0,"A conferência precisa acontecer antes do compartilhamento."],
["Os participantes afirmaram que:",["deixariam de usar internet.","passariam a produzir notícias.","usariam apenas redes abertas.","verificariam conteúdos recebidos."],3,"A intenção final foi conferir informações antes de repassá-las."],
["'Gratuito' significa:",["sem custo para o participante.","necessariamente obrigatório.","pago em parcelas.","exclusivo para crianças."],0,"Gratuito é aquilo pelo qual não se cobra pagamento."]]
],
["Os moradores de uma rua organizaram pontos de coleta de materiais recicláveis. No início, parte do material era descartada incorretamente, pois faltavam orientações claras. Depois da instalação de cartazes com exemplos, os erros diminuíram, e a equipe decidiu manter a comunicação visual.",[
["Qual problema existia inicialmente?",["Ausência total de moradores.","Descarte incorreto de materiais.","Excesso de cartazes.","Falta de coleta de água."],1,"A dificuldade relatada era a separação incorreta de recicláveis."],
["O termo 'pois' introduz:",["conclusão.","oposição.","explicação causal.","comparação."],2,"A falta de orientações explica os erros de descarte."],
["O que ajudou a reduzir os erros?",["Cartazes com exemplos.","Fechamento dos pontos.","Cobrança de multas.","Redução de moradores."],0,"Os erros diminuíram depois da instalação dos cartazes."],
["Que decisão foi tomada ao final?",["Substituir todos os materiais.","Retirar as lixeiras.","Encerrar as orientações.","Manter a comunicação visual."],3,"A decisão aparece expressamente na última oração."],
["A sequência temporal do texto é:",["orientações, redução de erros, descarte inicial.","descarte incorreto, cartazes, redução de erros.","redução de erros, descarte incorreto, cartazes.","cartazes, descarte incorreto, ausência de orientação."],1,"Primeiro houve erros, depois os cartazes e finalmente a diminuição dos erros."]]
]
];
for(const t of textos)for(const v of t[1])add("Português","Interpretação de texto",v[0],v[1],v[2],v[3],t[0]);
const g=[
["Crase","Assinale a frase em que o uso da crase está correto.",["Cheguei à escola cedo.","Entreguei o livro à Pedro.","Fui à pé para casa.","Começou à chover."],0,"Há crase em 'à escola': preposição a exigida por chegar + artigo feminino a."],
["Crase","Em qual alternativa a crase é obrigatória?",["Vou a trabalhar.","Referiu-se à professora.","Entreguei a documentação a ela.","Retornarei a qualquer hora."],1,"Referir-se rege a; 'professora' admite artigo a: à professora."],
["Crase","Complete: 'A reunião ocorrerá ___ oito horas'.",["as","a","às","há"],2,"A indicação de horário determinado normalmente recebe artigo e preposição: às oito horas."],
["Crase","Assinale a opção SEM erro de crase.",["À partir de amanhã, haverá aula.","Vou à pé.","Agradeço à você.","Dirigiu-se àquela sala."],3,"Àquela resulta de preposição a + pronome demonstrativo aquela."],
["Crase","Complete: 'Ela voltou ___ cidade onde nasceu'.",["à","há","ás","a"],0,"Voltar a + a cidade: à cidade."],
["Concordância verbal","Qual frase apresenta concordância verbal correta?",["Fazem dois anos que ele saiu.","Faz dois anos que ele saiu.","Houveram mudanças ontem.","Existe muitas vagas."],1,"'Fazer' indicando tempo decorrido é impessoal: faz dois anos."],
["Concordância verbal","Assinale a frase correta.",["Os aluno chegou cedo.","A equipe chegaram cedo.","Os agentes chegaram cedo.","Nós chegou cedo."],2,"O verbo concorda com o sujeito plural 'os agentes'."],
["Concordância verbal","Marque a alternativa correta.",["Houveram dúvidas.","Haviam muitas pessoas na fila.","Existia muitos problemas.","Havia muitas pessoas na fila."],3,"'Haver' no sentido de existir é impessoal e fica no singular."],
["Concordância verbal","Qual alternativa está correta?",["Existem soluções possíveis.","Existe soluções possíveis.","As soluções existe.","Há soluções possíveis e existem problema."],0,"O verbo existir concorda com o sujeito plural: existem soluções."],
["Concordância verbal","Complete: 'Nem o diretor nem os funcionários ___ presentes'.",["estava","estavam","esteve","está"],1,"Sujeito composto anteposto, com dois núcleos, pede verbo no plural."],
["Concordância nominal","Assinale a construção correta.",["As criança pequena.","Os relatório novos.","As crianças pequenas.","Uma cartas longas."],2,"Artigo, substantivo e adjetivo concordam no feminino plural."],
["Concordância nominal","Complete: 'É ___ a entrada de pessoas não autorizadas', com artigo antes de 'entrada'.",["proibido","proibidos","proibidas","proibida"],3,"Com o artigo 'a', o predicativo concorda: é proibida a entrada."],
["Concordância nominal","Escolha a frase correta.",["Seguem anexos os documentos.","Segue anexos os documentos.","Segue anexo os documentos.","Seguem anexa os documentos."],0,"'Anexos' concorda com 'documentos'; 'seguem' também está no plural."],
["Concordância nominal","Assinale a frase correta.",["Ela estava meio cansadas.","Ela estava meio cansada.","Ela estava meia cansada.","Ela estava meios cansada."],1,"'Meio' com valor de advérbio (um pouco) é invariável."],
["Concordância nominal","Complete: 'As informações estão ___'.",["atualizado","atualizada","atualizadas","atualizados"],2,"Adjetivo concorda com 'informações', feminino plural."],
["Pontuação","Qual frase usa corretamente a vírgula no vocativo?",["Marina envie o relatório.","Marina envie, o relatório.","Marina envie o, relatório.","Marina, envie o relatório."],3,"Vocativo 'Marina' deve ser separado por vírgula."],
["Pontuação","Assinale a frase com pontuação adequada.",["Quando terminou a aula, todos saíram.","Quando, terminou a aula todos saíram.","Quando terminou, a aula todos saíram.","Quando terminou a aula todos, saíram."],0,"A oração adverbial temporal anteposta pode ser separada por vírgula."],
["Pontuação","Na frase 'Pedro, venha aqui!', a vírgula separa:",["o sujeito.","o vocativo.","o predicado.","o objeto indireto."],1,"'Pedro' é a pessoa chamada diretamente: vocativo."],
["Pontuação","Em qual frase as vírgulas isolam uma explicação?",["Ontem, choveu.","Maria, saia.","Carlos, meu vizinho, chegou.","Comprei pão, leite, café."],2,"'Meu vizinho' é aposto explicativo, isolado por vírgulas."],
["Pontuação","Assinale a pontuação adequada.",["Se chover iremos depois.","Se chover iremos, depois.","Se, chover iremos depois.","Se chover, iremos depois."],3,"A oração subordinada condicional anteposta é separada por vírgula."],
["Ortografia e acentuação","Qual palavra está corretamente acentuada?",["saúde","saude","saú de","saudê"],0,"'Saúde' tem hiato com u tônico, conforme a regra de acentuação."],
["Ortografia e acentuação","Assinale a grafia correta.",["excessão","exceção","excesssão","esceção"],1,"A grafia correta é 'exceção'."],
["Ortografia e acentuação","Qual palavra é proparoxítona?",["café","papel","médico","caju"],2,"MÉ-di-co tem tonicidade na antepenúltima sílaba."],
["Ortografia e acentuação","Assinale a forma correta no plural.",["cidadões","cidadães","cidadãoses","cidadãos"],3,"O plural consagrado é 'cidadãos'."],
["Ortografia e acentuação","Qual alternativa apresenta palavra escrita corretamente?",["privilégio","previlégio","previlêgio","privilejio"],0,"A forma correta é 'privilégio'."],
["Classes de palavras","Na frase 'Ela chegou rapidamente', a palavra 'rapidamente' é:",["adjetivo.","advérbio.","artigo.","substantivo."],1,"Modifica o verbo 'chegou', indicando modo."],
["Classes de palavras","Em 'As crianças brincaram', a palavra 'As' é:",["verbo.","pronome pessoal.","artigo definido.","preposição."],2,"'As' determina o substantivo 'crianças'."],
["Classes de palavras","Em 'um dia ensolarado', 'ensolarado' é:",["substantivo.","verbo.","advérbio.","adjetivo."],3,"A palavra caracteriza o substantivo 'dia'."],
["Classes de palavras","Na frase 'Nós estudamos', 'Nós' é:",["pronome pessoal.","artigo.","conjunção.","preposição."],0,"'Nós' é pronome pessoal do caso reto."],
["Classes de palavras","Em 'Estudou porque queria aprender', 'porque' é:",["interjeição.","conjunção causal.","artigo.","numeral."],1,"Liga orações e apresenta a causa de estudar."],
["Regência","Qual frase apresenta regência adequada no padrão formal?",["Assisti o filme ontem.","Prefiro mais chá do que café.","Assisti ao filme ontem.","Obedeci o regulamento."],2,"Assistir no sentido de ver rege preposição a: assistir ao filme."],
["Regência","Assinale a frase correta.",["Prefiro mais água do que suco.","Prefiro água do que suco.","Prefiro de água a suco.","Prefiro água a suco."],3,"Na norma-padrão, prefere-se uma coisa a outra."],
["Regência","Complete: 'Os alunos obedeceram ___ regras'.",["às","as","à","há"],0,"Obedecer rege a; 'as regras' com artigo plural: às regras."],
["Regência","Qual alternativa está correta?",["O trabalho visa o bem-estar.","O trabalho visa ao bem-estar.","O trabalho visa no bem-estar.","O trabalho visa pelo bem-estar."],1,"Visar no sentido de ter por objetivo rege preposição a na norma-padrão."],
["Regência","Complete: 'Ela se lembrou ___ compromisso'.",["o","ao","do","no"],2,"Lembrar-se, pronominal, rege preposição de: lembrou-se do compromisso."],
["Sintaxe","Na frase 'A enfermeira orientou os moradores', o sujeito é:",["orientou.","os moradores.","a enfermeira orientou.","A enfermeira."],3,"'A enfermeira' é quem pratica a ação."],
["Sintaxe","Em 'Os alunos leram o aviso', 'o aviso' é:",["objeto direto.","objeto indireto.","sujeito.","vocativo."],0,"O verbo 'ler' é transitivo direto nesse contexto."],
["Sintaxe","Em 'Choveu durante a madrugada', o sujeito é:",["a madrugada.","inexistente.","durante.","oculto: ele."],1,"'Chover' em sentido meteorológico é impessoal: oração sem sujeito."],
["Sintaxe","Qual é o predicado de 'As crianças brincaram no pátio'?",["As crianças.","crianças brincaram.","brincaram no pátio.","no pátio as."],2,"Predicado é o que se declara sobre o sujeito 'As crianças'."],
["Sintaxe","Em 'O relatório foi entregue pela equipe', 'pela equipe' é:",["sujeito.","objeto direto.","vocativo.","agente da passiva."],3,"Indica o ser que pratica a ação na voz passiva."],
["Semântica e figuras","Em 'A notícia caiu como uma bomba', há:",["comparação.","antítese.","eufemismo.","catacrese."],0,"'Como uma bomba' explicita uma comparação."],
["Semântica e figuras","O antônimo de 'escasso' é:",["raro.","abundante.","limitado.","insuficiente."],1,"'Escasso' significa pouco; seu oposto é 'abundante'."],
["Semântica e figuras","Em 'O vento sussurrou pela janela', há:",["ironia.","hipérbole.","personificação.","eufemismo."],2,"Atribui ao vento uma ação humana: sussurrar."],
["Semântica e figuras","O sinônimo mais próximo de 'prudente' é:",["impulsivo.","distraído.","imprudente.","cuidadoso."],3,"Prudência envolve cautela e cuidado."],
["Semântica e figuras","Na frase 'Estou morrendo de fome', a figura predominante é:",["hipérbole.","metonímia.","sinestesia.","elipse."],0,"A expressão exagera a intensidade da fome."],
["Formação, pronomes e porquês","Em 'infeliz', o elemento 'in-' é:",["sufixo.","prefixo.","radical independente.","desinência verbal."],1,"O prefixo 'in-' aparece antes do radical e expressa negação."],
["Formação, pronomes e porquês","Assinale o uso correto de 'por que'.",["Não sei porque ele faltou.","Ela explicou por quê chegou.","Por que você chegou cedo?","Este é o motivo porquê saí."],2,"Em pergunta direta, usa-se 'por que' separado e sem acento."],
["Formação, pronomes e porquês","Assinale a frase correta.",["Aonde está o livro?","Aonde você mora?","Aonde fica a escola?","Aonde você vai?"],3,"'Aonde' é usado com ideia de movimento para algum lugar."],
["Formação, pronomes e porquês","Qual palavra é formada por derivação sufixal?",["felizmente","refazer","passatempo","guarda-chuva"],0,"'Felizmente' acrescenta o sufixo '-mente' a 'feliz'."],
["Formação, pronomes e porquês","Complete: 'Não entendi o ___ da mudança'.",["por que","porquê","porque","por quê"],1,"Como substantivo acompanhado de artigo, escreve-se 'o porquê'."]
];
for(const v of g)add("Português",v[0],v[1],v[2],v[3],v[4]);
function f(n){return Number(n.toFixed(2)).toLocaleString("pt-BR",{maximumFractionDigits:2});}
function M(tema,enunciado,resultado,explicacao,unidade,erros){
  const index=banco.filter(x=>x.area==="Matemática").length;
  const opt=(x)=>(unidade==="R$"?"R$ ":"")+f(x)+(unidade&&unidade!=="R$"?" "+unidade:"");
  const alternativas=[opt(resultado)];
  for(const x of erros){
    if(Number.isFinite(x)&&!alternativas.includes(opt(x)))alternativas.push(opt(x));
    if(alternativas.length===4)break;
  }
  if(alternativas.length!==4)throw Error("Distratores insuficientes: "+enunciado);
  // Permutação independente por item. Nenhuma relação entre o acerto e o ranking dos valores.
  let seed=Math.imul(index+1,2654435761)>>>0;
  for(let i=3;i>0;i--){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;const j=(seed>>>0)%(i+1);[alternativas[i],alternativas[j]]=[alternativas[j],alternativas[i]];}
  add("Matemática",tema,enunciado,alternativas,alternativas.indexOf(opt(resultado)),explicacao+" Resposta: "+opt(resultado)+".","");
}
const discounts=[[100,10],[200,15],[350,20],[480,25]];
for(const [v,p] of discounts)M("Porcentagem","Um produto custa R$ "+f(v)+" e recebeu desconto de "+p+"%. Qual é o preço após o desconto?",v*(1-p/100),"Desconto: "+f(v)+" × "+p+"/100. Valor final: R$ "+f(v*(1-p/100))+".","R$",[v*p/100,v*(1+p/100),v-p,v]);
for(const [v,p] of [[100,5],[250,12],[400,15],[800,25]])M("Porcentagem","Um serviço de R$ "+f(v)+" sofreu reajuste de "+p+"%. Qual é o novo valor?",v*(1+p/100),"Novo valor = "+f(v)+" × (1 + "+p+"/100).","R$",[v*p/100,v*(1-p/100),v+p,v]);
for(const [q,v,n] of [[4,60,10],[5,75,8],[6,54,12],[8,120,6]])M("Regra de três","Se "+q+" unidades custam R$ "+f(v)+", quanto custam "+n+" unidades ao mesmo preço unitário?",v*n/q,"Divida "+f(v)+" por "+q+" e multiplique por "+n+".","R$",[v*q/n,v/q,v*n,v*(n-q)/q]);
for(const [p,d,p2] of [[2,12,3],[3,12,4],[4,16,8],[6,18,9]])M("Regra de três","Em uma tarefa, "+p+" trabalhadores levam "+d+" dias, com a mesma produtividade. Quantos dias levariam "+p2+" trabalhadores?",p*d/p2,"Na proporção inversa, trabalhadores × dias é constante: "+p+" × "+d+" ÷ "+p2+".","dias",[d*p2/p,d,p*d,p2*d]);
for(const [cap,t,m] of [[500,2,3],[1000,3,4],[1500,4,5],[2400,5,6]])M("Juros","Qual é o JURO SIMPLES de R$ "+f(cap)+" aplicado a "+t+"% ao mês por "+m+" meses?",cap*t*m/100,"Use J = C × i × t; i = "+t+"/100 e t = "+m+".","R$",[cap*t/100,cap*(1+t*m/100),cap*t*m,cap*m/100]);
for(const [cap,t,m] of [[1000,10,2],[2000,10,2],[1000,20,2],[2000,5,2]])M("Juros","Qual é o MONTANTE de R$ "+f(cap)+" a juros compostos de "+t+"% ao período durante "+m+" períodos?",cap*Math.pow(1+t/100,m),"Montante = C × (1 + i)^t = "+f(cap)+" × (1 + "+t+"/100)^"+m+".","R$",[cap*(1+t*m/100),cap*(1+t/100),cap*((1+t/100)**m-1),cap*(1+t*m)]);
for(const [a,b,n] of [[3,5,100],[2,3,90],[4,7,70],[5,8,96]])M("Frações","Quanto é "+a+"/"+b+" de "+n+"?",n*a/b,"Calcule "+n+" × "+a+" ÷ "+b+".","",[n*b/a,n/b,n*a,n*(b-a)/b]);
for(const [s,v,e] of [["2,4 + 3,75",6.15,[5.79,6.55,5.15]],["0,75 × 12",9,[90,0.9,8.4]],["13,5 - 8,25",5.25,[5.75,4.25,21.75]],["7,2 ÷ 0,6",12,[1.2,4.32,120]]])M("Operações","Calcule: "+s+".",v,"Efetue a operação decimal respeitando a posição das casas decimais.","",e);
for(const [h,m] of [[1,15],[2,30],[1,45],[3,5]])M("Medidas","Quantos minutos existem em "+h+" hora(s) e "+m+" minuto(s)?",60*h+m,"Cada hora contém 60 minutos: "+h+" × 60 + "+m+".","min",[100*h+m,60*h,m,60*(h+m)]);
for(const km of [2.5,0.75,1.2,3.05])M("Medidas","Converta "+f(km)+" quilômetros para metros.",1000*km,"Multiplique a quantidade de quilômetros por 1.000.","m",[100*km,10000*km,km/1000,10*km]);
for(const [a,b,c] of [[3,7,22],[5,-4,26],[2,9,31],[4,-6,10]])M("Equações","Resolva "+a+"x "+(b>=0?"+ "+b:"- "+(-b))+" = "+c+". Qual é x?",(c-b)/a,"Isolando x: x = ("+c+" - ("+b+")) ÷ "+a+".","",[(c+b)/a,c-b,c/a,(b-c)/a]);
for(const [b,c,roots] of [[-5,6,"2 e 3"],[-7,10,"2 e 5"],[-9,20,"4 e 5"],[-8,15,"3 e 5"]])M("Equações","Qual é a SOMA das raízes de x² "+(b<0?"- "+(-b):"+ "+b)+"x + "+c+" = 0?",-b,"Pela relação de Viète, a soma das raízes é -b/a. As raízes são "+roots+".","",[b,c,-c,b*b-4*c]);
for(const [a,b,x] of [[2,3,4],[3,-2,5],[5,1,2],[4,-1,6]])M("Funções","Se f(x) = "+a+"x "+(b>=0?"+ "+b:"- "+(-b))+", quanto vale f("+x+")?",a*x+b,"Substitua x = "+x+": "+a+" × "+x+" + ("+b+").","",[a*x-b,x+b,a*(x+b),a+b+x]);
for(const h of [2,3,4,5])M("Funções","Qual é a abscissa do vértice da parábola y = x² - "+(2*h)+"x + "+(h*h+1)+"?",h,"Para ax²+bx+c, x do vértice = -b/(2a). Aqui b = -"+(2*h)+" e a = 1.","",[2*h,-h,h*h+1,-2*h]);
for(const [a,d,n] of [[2,3,8],[5,4,7],[10,2,12],[1,5,6]])M("Progressões","Uma PA tem primeiro termo "+a+" e razão "+d+". Qual é o "+n+"º termo?",a+(n-1)*d,"Use a_n = a_1 + (n - 1) × r.","",[a+n*d,a+(n-2)*d,n*d,a*d]);
for(const [a,r,n] of [[2,2,6],[3,2,5],[1,3,5],[5,2,4]])M("Progressões","Uma PG começa em "+a+" e tem razão "+r+". Qual é o "+n+"º termo?",a*Math.pow(r,n-1),"Use a_n = a_1 × r^(n-1).","",[a*r**n,a*r**(n-2),a+(n-1)*r,a*n*r]);
for(const [a,b] of [[7,4],[10,6],[12,8],[15,9]])M("Geometria plana","Um retângulo tem lados de "+a+" m e "+b+" m. Qual é seu perímetro?",2*(a+b),"Perímetro = 2 × (comprimento + largura).","m",[a+b,a*b,2*a+2*a,2*b+2*b]);
for(const [b,h] of [[10,6],[12,8],[15,4],[18,7]])M("Geometria plana","Um triângulo possui base "+b+" cm e altura "+h+" cm. Qual é a área?",b*h/2,"Área do triângulo = base × altura ÷ 2.","cm²",[b*h,b+h,b*h/4,2*(b+h)]);
for(const [a,b,c] of [[2,3,4],[4,5,3],[3,6,5],[2,7,8]])M("Geometria espacial","Uma caixa retangular mede "+a+" cm × "+b+" cm × "+c+" cm. Qual é o volume?",a*b*c,"Multiplique comprimento × largura × altura.","cm³",[a*b+a*c+b*c,a*b,a+b+c,2*(a*b+a*c+b*c)]);
for(const [a,b,c] of [[3,4,5],[5,12,13],[8,15,17],[7,24,25]])M("Geometria plana","Um triângulo retângulo tem catetos "+a+" cm e "+b+" cm. Qual é a hipotenusa?",c,"Teorema de Pitágoras: h² = "+a+"² + "+b+"².","cm",[a+b,b,c*c,Math.abs(b-a)]);
for(const xs of [[5,7,9],[8,10,12],[6,8,10,12],[12,14,16,18]])M("Estatística","Qual é a média aritmética de "+xs.join(", ")+"?",xs.reduce((a,b)=>a+b,0)/xs.length,"Some os valores e divida pela quantidade de números.","",[xs.reduce((a,b)=>a+b,0),Math.max(...xs),Math.min(...xs),Math.max(...xs)-Math.min(...xs)]);
for(const [mat,port,nenhum] of [[65,55,20],[70,50,10],[60,45,15],[75,55,20]])M("Probabilidade","Em uma turma, "+mat+"% estudam Matemática, "+port+"% estudam Português e "+nenhum+"% não estudam nenhuma dessas matérias. Qual percentual estuda AMBAS?",mat+port+nenhum-100,"Pela inclusão-exclusão: ambas = "+mat+"% + "+port+"% - (100% - "+nenhum+"%) = "+(mat+port+nenhum-100)+"%.","%",[mat+port-100,100-nenhum,Math.min(mat,port),nenhum]);
for(const [n,k] of [[6,2],[7,3],[8,2],[9,3]]){let resposta=1;for(let i=0;i<k;i++)resposta*=n-i;M("Análise combinatória","Uma equipe possui "+n+" participantes. Serão escolhidas "+k+" pessoas para apresentar, em ordem definida e sem repetição. De quantas maneiras diferentes isso pode ocorrer?",resposta,"Como a ordem importa, multiplique "+Array.from({length:k},(_,i)=>n-i).join(" × ")+" = "+resposta+".","maneiras",[resposta/(k===2?2:6),n**k,n*k,(n-1)**k]);}
for(const [inicio,pulo1,pulo2] of [[4,3,6],[2,4,7],[5,2,5],[7,5,8]]){const seq=[inicio];for(let i=0;i<6;i++)seq.push(seq.at(-1)+(i%2===0?pulo1:pulo2));M("Raciocínio lógico","Na sequência "+seq.join(", ")+", __, as diferenças alternam entre dois valores. Qual é o próximo termo?",seq.at(-1)+pulo1,"As diferenças alternam +"+pulo1+" e +"+pulo2+". Após o último termo, soma-se "+pulo1+".","",[seq.at(-1)+pulo2,seq.at(-1)+pulo1+pulo2,seq.at(-1)-pulo1,seq.at(-1)+1]);}
for(const [a,b] of [[12,18],[8,12],[6,15],[9,12]]){const mdc=(x,y)=>y?mdc(y,x%y):x;const mmc=a*b/mdc(a,b);M("MMC e problemas","Dois sensores emitem sinais a cada "+a+" e "+b+" minutos. Se começaram juntos, após quantos minutos voltarão a emitir juntos pela primeira vez?",mmc,"Calcule o mínimo múltiplo comum de "+a+" e "+b+": "+mmc+".","min",[a*b,mdc(a,b),a+b,Math.max(a,b)]);}
// Reforço autoral: contextualização e tópicos pouco cobertos. IDs dos 200 itens anteriores permanecem.
const textoRelatorio="Em março, a unidade do bairro ampliou o atendimento até as 19h em três dias da semana. O relatório do primeiro mês registrou mais consultas concluídas, mas também notou que as faltas se concentraram nos horários novos. A equipe não atribuiu as ausências ao horário: ainda não sabia se os avisos tinham chegado a todos. Para o mês seguinte, manteve a escala e passou a confirmar as consultas no dia anterior. Só então compararia os índices de presença.";
const textoCircular="A biblioteca recebeu doações de livros durante uma campanha. A princípio, a equipe pensou em distribuir todos os exemplares às escolas; entretanto, as listas enviadas pelos professores mostraram que parte do acervo não atendia às turmas. Esses volumes foram destinados à feira comunitária, e o valor arrecadado ajudou a comprar títulos pedidos pelas escolas. A mudança preservou o objetivo da campanha, embora tenha alterado a forma de alcançá-lo.";
function aprofundar(area,tema,enunciado,opcoes,correta,explicacao,notas,texto=""){
  add(area,tema,enunciado,opcoes,correta,explicacao,texto);
  const q=banco.at(-1);
  q.nivel="aplicação"; q.notas=notas; q.reforcoEdital=true;
}
const P=(...args)=>aprofundar("Português",...args);
const Q=(...args)=>aprofundar("Matemática",...args);
P("Interpretação de texto","Que conclusão o relatório permite sobre as faltas?",
 ["O novo horário causou as faltas.","As faltas se concentraram no horário novo; a causa não foi determinada.","As confirmações reduziram as faltas no primeiro mês.","A ampliação não aumentou o atendimento."],1,
 "O relato separa observação (onde as faltas se concentraram) de explicação (ainda desconhecida).",
 ["Concentração não demonstra causa.","Distingue o dado da hipótese.","A confirmação ficou para o mês seguinte.","O relatório registrou mais consultas concluídas."],textoRelatorio);
P("Coesão e coerência","No último período, a expressão ‘só então’ remete a qual etapa?",
 ["À primeira avaliação, antes das mudanças.","À publicação da escala inicial.","À visita dos moradores.","Ao momento posterior à confirmação de consultas no novo mês."],3,
 "A expressão faz referência temporal ao procedimento do período anterior: manter a escala e confirmar consultas antes da comparação.",
 ["Esse momento é anterior ao novo procedimento.","Não é a etapa mencionada imediatamente antes.","O texto não menciona visita.","A confirmação vem antes da nova comparação."],textoRelatorio);
P("Sintaxe","Como reescrever ‘a equipe não atribuiu as ausências ao horário’ na voz passiva, preservando o sentido?",
 ["As ausências não foram atribuídas ao horário pela equipe.","O horário não foi atribuído às ausências pela equipe.","A equipe não se atribuiu as ausências.","As ausências não são atribuídas ao horário pela equipe."],0,
 "O objeto direto ‘as ausências’ vira sujeito, com ‘foram atribuídas’ no passado e ‘pela equipe’ como agente.",
 ["Preserva sujeito paciente, ação, tempo e agente.","Troca os papéis de horário e ausências.","Não é voz passiva e muda o sentido.","A mudança para o presente altera o tempo."],textoRelatorio);
P("Coesão e coerência","A que se refere ‘esses volumes’ na segunda passagem?",
 ["A todos os livros doados.","Aos títulos comprados posteriormente.","À parte do acervo que não atendia às turmas.","Às listas de títulos dos professores."],2,
 "A retomada aponta para o subconjunto dos livros considerado inadequado para as turmas.",
 ["O texto distingue apenas uma parte.","A compra ocorre depois da venda.","É a parte destinada à feira.","As listas não foram destinadas à feira."],textoCircular);
P("Semântica e figuras","Em ‘embora tenha alterado a forma’, a oração introduz qual relação?",
 ["Causa.","Concessão.","Condição.","Finalidade."],1,
 "Admite-se a mudança de método sem negar o que foi afirmado: a campanha preservou o objetivo.",
 ["A oração não motiva o resultado.","Uma ideia contrária não impede a outra.","Não há hipótese de que dependa o resultado.","Não indica o objetivo da mudança."],textoCircular);
P("Interpretação de texto","Qual decisão melhor expressa a lógica da equipe?",
 ["Selecionar formas diferentes de aproveitar o acervo para atender ao pedido das escolas.","Priorizar a feira para substituir a campanha.","Distribuir o acervo inteiro sem consultar as escolas.","Cancelar as doações após o retorno dos professores."],0,
 "A equipe usou parte da doação de forma indireta para chegar ao mesmo objetivo: disponibilizar títulos úteis às escolas.",
 ["Integra a seleção inicial e o uso do valor arrecadado.","A feira é um meio, não o objetivo final.","Foi a ideia inicial, depois revista.","A campanha não foi cancelada."],textoCircular);
P("Fonética e fonologia","Em qual palavra há um dígrafo consonantal e um encontro consonantal?",
 ["Chave.","Prato.","Canto.","Trilho."],3,
 "Em ‘trilho’, t e r têm sons distintos, enquanto lh representa um só fonema.",
 ["Há ch, mas não encontro consonantal.","Há pr, mas não dígrafo consonantal.","O n marca nasalização, e não forma o encontro procurado.","tr é encontro; lh é dígrafo." ]);
P("Fonética e fonologia","Qual separação silábica respeita a presença de hiato?",
 ["Sa-ú-de.","Sau-de.","Saú-de.","Sa-úd-e."],0,
 "As vogais a e u são pronunciadas em sílabas distintas; o u tônico recebe acento.",
 ["Separa as vogais que formam o hiato.","Junta o a e o u.","Mantém as vogais na mesma sílaba.","Separa indevidamente d de e." ]);
P("Discurso direto e indireto","A moradora disse: ‘Entregarei a ficha amanhã’. Qual reescrita usa discurso indireto sem trocar o ponto de vista temporal?",
 ["A moradora disse que entrega a ficha hoje.","A moradora perguntou se entregara a ficha.","A moradora disse que entregaria a ficha no dia seguinte.","A moradora disse que entregou sua ficha ontem."],2,
 "O futuro do presente passa a futuro do pretérito, e ‘amanhã’ vira ‘no dia seguinte’ em relação ao momento da fala.",
 ["Muda tempo e referência de dia.","Troca afirmação por pergunta.","Preserva a projeção futura.","Transforma previsão em ação passada." ]);
P("Colocação pronominal","Em qual frase a colocação do pronome segue a norma-padrão?",
 ["Nunca avisaram-me do novo prazo.","Não me avisaram do novo prazo.","Me avisaram ontem pela manhã.","Não avisaram-me do novo prazo."],1,
 "A palavra negativa atrai o pronome para antes do verbo: ‘não me avisaram’.",
 ["‘Nunca’ também atrai o pronome.","Próclise depois da palavra negativa.","Na norma-padrão formal, evita-se iniciar a frase com pronome oblíquo átono.","Com ‘não’, usa-se próclise." ]);
P("Ortografia e acentuação","Em qual par as duas palavras seguem a regra de hífen por repetição da vogal na junção?",
 ["Autoescola e infraestrutura.","Antissocial e minissaia.","Ex-aluno e vice-diretor.","Micro-ondas e anti-inflamatório."],3,
 "Em ‘micro-ondas’ há o+o; em ‘anti-inflamatório’, i+i. A coincidência das vogais exige hífen.",
 ["Os prefixos se unem a vogais diferentes.","O s duplica; não há vogais iguais na junção.","O hífen decorre desses prefixos, não de vogal repetida.","Mesma vogal dos dois lados em ambos os casos." ]);
P("Pontuação","Em qual frase as vírgulas destacam um vocativo?",
 ["Moradores, compareçam à reunião.","Os moradores, animados, compareceram.","No sábado, os moradores compareceram.","A Agente Clara, coordenadora da equipe, compareceu."],0,
 "‘Moradores’ é o grupo a quem se dirige a ordem; o chamamento é vocativo.",
 ["Há chamamento direto.","‘Animados’ caracteriza o sujeito.","‘No sábado’ indica tempo.","‘Coordenadora da equipe’ funciona como aposto." ]);

Q("Função logarítmica","Se log₂(x − 1) = 3, quanto vale x?",
 ["7","9","8","4"],1,
 "A igualdade significa x − 1 = 2³ = 8, então x = 9. A solução respeita x > 1.",
 ["Subtraiu 1 em vez de somar.","Converteu para potência e isolou x.","É o valor de x − 1, não de x.","Somou 1 ao expoente." ]);
Q("Função exponencial","Um cadastro começou com 320 pendências e perde 25% do total restante a cada ciclo. Quantas restam após dois ciclos?",
 ["160","240","150","180"],3,
 "Depois do primeiro ciclo restam 240. O segundo reduz 25% de 240, isto é, 60. Restam 180.",
 ["Aplicou 50% de uma vez sobre a base inicial.","Computou só um ciclo.","Não usou o total restante como base.","Calculou 320 × 0,75²." ]);
Q("Sistemas lineares","Uma feira vendeu 38 ingressos. Adultos pagaram R$ 12; estudantes, R$ 7. O total foi R$ 351. Quantos estudantes compraram ingresso?",
 ["21","17","23","19"],0,
 "Se todos pagassem R$ 12, o total seria R$ 456. A diferença de R$ 105 corresponde a R$ 5 a menos por estudante: 105 ÷ 5 = 21.",
 ["É o número de ingressos mais baratos.","É a quantidade de adultos.","A receita seria R$ 341.","A receita seria R$ 361." ]);
Q("Inequações","Uma gráfica cobra R$ 18 fixos mais R$ 2,50 por apostila. Com R$ 74, qual o maior número de apostilas que se pode imprimir?",
 ["23","29","22","20"],2,
 "A condição é 18 + 2,50n ≤ 74, ou n ≤ 22,4. O maior número inteiro possível é 22.",
 ["Com 23, o orçamento seria ultrapassado.","Ignora a taxa fixa.","É o maior inteiro abaixo do limite.","Cabe no orçamento, mas não é o máximo." ]);
Q("Tabelas e gráficos","Em qual turno a proporção de visitas concluídas foi maior?",
 ["Manhã","Tarde","Noite","Manhã e noite empataram"],1,
 "Compare concluídas ÷ agendadas: manhã 32/40 = 80%; tarde 27/30 = 90%; noite 34/40 = 85%.",
 ["O total absoluto não é a proporção.","90% é a maior taxa.","Foi o maior número bruto, mas não a maior taxa.","Os denominadores são iguais, os numeradores não." ],
 "Turno | Agendadas | Concluídas\nManhã | 40 | 32\nTarde | 30 | 27\nNoite | 40 | 34");
Q("Probabilidade","Usando a tabela, se uma pessoa for sorteada somente entre as visitas concluídas à tarde, qual é a chance de sua visita ter sido um retorno?",
 ["20%","25%","40%","30%"],3,
 "O universo é de 30 visitas concluídas à tarde. Das 30, 9 são retornos: 9 ÷ 30 = 30%.",
 ["Não corresponde à razão 9/30.","9 é um quarto de 36, não de 30.","Resultaria de usar uma base menor.","Usa apenas as visitas do grupo indicado." ],
 "Turno | Primeiras visitas | Retornos\nManhã | 18 | 12\nTarde | 21 | 9");
Q("Geometria analítica","Os postos A e B aparecem no mapa nos pontos (1, 2) e (7, 10). Uma unidade equivale a 100 m. Qual a distância em linha reta?",
 ["1.000 m","1.400 m","600 m","800 m"],0,
 "As diferenças são 6 e 8. A hipotenusa é √(6² + 8²) = 10 unidades. Multiplicando por 100, dá 1.000 m.",
 ["Usa as duas componentes e a escala.","Soma os deslocamentos pelos eixos.","Considera apenas o eixo horizontal.","Considera apenas o eixo vertical." ]);
Q("Trigonometria","Uma rampa reta de 8 m faz 30° com o piso. Usando sen 30° = 0,5, qual a altura vencida?",
 ["16 m","8 m","4 m","2 m"],2,
 "A altura é o cateto oposto. Portanto, altura ÷ 8 = 0,5, e altura = 4 m.",
 ["Dividiu a hipotenusa pelo seno.","Confundiu a altura com o comprimento da rampa.","Multiplicou a hipotenusa pelo seno.","Aplicou o fator 0,5 duas vezes." ]);
Q("Matemática financeira","Uma compra de R$ 800 recebe 10% de desconto e, sobre o valor descontado, incide uma taxa de 5%. Qual o total?",
 ["R$ 760","R$ 756","R$ 720","R$ 840"],1,
 "O desconto reduz para 800 × 0,90 = 720. A taxa incide sobre 720: 720 × 1,05 = 756.",
 ["Tratou o efeito como desconto líquido de 5% sobre R$ 800.","Aplicou cada porcentagem à sua base correta.","Parou antes da taxa.","Aplicou a taxa sem desconto." ]);
Q("Lógica com restrições","Três visitas (A, B e C) serão feitas em sequência. A não pode ser a primeira, e B precisa vir antes de C. Qual afirmação é necessariamente verdadeira?",
 ["A é a última.","C é a última.","A vem antes de C.","B é a primeira."],3,
 "O primeiro lugar não pode ser A. Também não pode ser C, pois B precisa vir antes. Logo, só pode ser B.",
 ["B–A–C atende às condições.","B–C–A atende às condições.","B–C–A contradiz a afirmação.","Exclui corretamente A e C da primeira posição." ]);
Q("Radiciação e potências","Um terreno quadrado de 144 m² receberá tela no contorno, deixando um portão de 3 m sem tela. Quantos metros comprar?",
 ["45","48","33","141"],0,
 "O lado mede √144 = 12 m. O contorno tem 4 × 12 = 48 m; sem o portão, 48 − 3 = 45 m.",
 ["Calculou lado, perímetro e descontou a abertura.","Não descontou o portão.","Contou só três lados e subtraiu a abertura.","Subtraiu comprimento de uma área." ]);
Q("Números complexos","Dados z = 3 + 2i e w = 1 − i, com i² = −1, qual é z × w?",
 ["1 − i","5 + i","5 − i","3 − i"],2,
 "Distribua: 3 − 3i + 2i − 2i². Como i² = −1, a parte real é 3 + 2 = 5 e a imaginária é −i.",
 ["Usou i² = 1.","Errou o sinal de −3i + 2i.","Distribuiu os quatro produtos corretamente.","Omitiu −2i²." ]);

if(banco.length!==224||banco.filter(x=>x.area==="Português").length!==112||banco.filter(x=>x.area==="Matemática").length!==112)throw Error("Contagem incorreta: "+banco.length);
if(new Set(banco.map(x=>x.id)).size!==224||new Set(banco.map(x=>x.enunciado+"|"+x.texto+"|"+x.tema)).size!==224)throw Error("IDs ou enunciados duplicados.");

/* Auditoria editorial: prova passada confirma TEMA, nunca a autoria ou igualdade da questão.
   Referência A: 2026, Câmara de Arujá, Auxiliar Administrativo (IGECS) - questões catalogadas.
   Referência B: 2024, Barueri, Cuidador Social (IGECS) - resolução das 20 de Matemática.
   A mesma banca cobra Conhecimentos Específicos em outros editais de ACS, MAS NÃO no edital Tapiraí PSPMT 003/2026. */
const REF_P="https://www.qconcursos.com/questoes-de-concursos/provas/igecs-2026-camara-de-aruja-sp-auxiliar-administrativo/questoes";
const REF_M24="https://www.youtube.com/watch?v=QAgBEJY_jyI";
const REF_M26="https://www.qconcursos.com/questoes-de-concursos/provas/igecs-2026-camara-de-aruja-sp-auxiliar-administrativo/questoes";
const confirmadosP=new Set(["Interpretação de texto","Crase","Concordância verbal","Concordância nominal","Ortografia e acentuação","Classes de palavras","Regência","Sintaxe","Formação, pronomes e porquês"]);
const confirmadosM=new Set(["Porcentagem","Regra de três","Juros","Frações","Operações","Medidas","Equações","Funções","Progressões","Geometria plana","Geometria espacial","Probabilidade","Análise combinatória","Raciocínio lógico","MMC e problemas"]);
for(const q of banco){
  q.origem="Questão autoral de treinamento — não aplicada pelo IGECS";
  const confirmado=q.area==="Português"?confirmadosP.has(q.tema):confirmadosM.has(q.tema);
  // Em Português, a confirmação de "formação/pronomes" não prova que 'porquês' ou 'aonde' foram cobrados.
  const excecao=q.tema==="Formação, pronomes e porquês" && (/porqu|Aonde|aonde/.test(q.enunciado)||/porqu/.test(q.alternativas.join(" ")));
  q.evidencia=confirmado&&!excecao&&!q.reforcoEdital?"tema-documentado":"somente-edital";
  q.referencia=q.evidencia==="tema-documentado"?(q.area==="Português"?REF_P:(["Juros","Medidas","Progressões","Geometria espacial"].includes(q.tema)?REF_M24:REF_M26)):"";
  q.observacao=q.evidencia==="tema-documentado"?"Assunto observado em prova anterior, mas esta questão é inédita e pode ser mais simples que a prova.":"Previsto no edital de Tapiraí, porém sem ocorrência histórica conferida nas amostras pesquisadas.";
}

window.BANCO_QUESTOES=Object.freeze(banco);
})();
