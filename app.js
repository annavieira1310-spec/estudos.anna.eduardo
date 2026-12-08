const KEY='foco_duo_v1',START='2026-12-09',PREPD='2026-12-08';
const pad=n=>String(n).padStart(2,'0');
const iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const pd=s=>new Date(s+'T12:00:00');
const addD=(s,n)=>{const d=pd(s);d.setDate(d.getDate()+n);return iso(d)};
const diff=(a,b)=>Math.round((pd(b)-pd(a))/864e5);
const DW=['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];
const fm=s=>{const d=pd(s);return DW[d.getDay()]+' '+pad(d.getDate())+'/'+pad(d.getMonth()+1)};
const TODAY=iso(new Date());
const uid=()=>Math.random().toString(36).slice(2,9);
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const $=id=>document.getElementById(id);
const gh=w=>w<=2?1.5:w<=4?2:w<=6?2.5:3;
const pct=(a,b)=>b?Math.round(a/b*100):0;
const PREPS=[['Organizar o ambiente de estudo','Mesa, boa luz, celular fora do alcance e fones à mão.'],['Definir metas líquidas','Horas líquidas por dia e questões por dia. Sugestão: começar com 1h30 e 10 questões.'],['Criar pastas e materiais','PDFs, leis secas, resumos e o caderno de erros (digital ou de papel).'],['Fazer o diagnóstico inicial','Cerca de 30 questões sem consulta, para saber o ponto de partida.'],['Revisar o edital','Marcar o conteúdo programático, o peso das disciplinas e a data da prova.'],['Escolher as fontes de estudo','Um curso ou canal por matéria e um banco de questões da banca alvo.'],['Configurar a rotina','Horários fixos, dia de revisão semanal e dia de descanso.'],['Preparar o Caderno de Erros','Leia o método na aba e cadastre os primeiros erros do diagnóstico.']];
const BANCAS=[
{n:'Cebraspe (ex-Cespe)',f:'Certo/Errado (e múltipla escolha em algumas provas)',p:'Cobra letra da lei, jurisprudência (STF/STJ) e interpretação. Textos e itens longos, com muitos detalhes.',g:'Trocas sutis de sujeito, prazo ou competência; palavras absolutas (sempre, nunca, somente, exclusivamente); inversão de regra e exceção.',c:'Em muitas provas, cada item errado anula um certo. Confira no edital se vale essa regra e se há nota de corte por bloco.',d:'Só marque o que você sabe quando houver desconto por erro. Treine muitas provas antigas e leia cada item procurando a palavra que o torna falso.'},
{n:'FGV',f:'Múltipla escolha, 5 alternativas',p:'Enunciados longos, casos práticos e aplicação da lei. Cobra jurisprudência recente e entendimentos de tribunais superiores.',g:'Alternativas muito parecidas, que só diferem em um detalhe; pergunta escondida no fim do enunciado; casos com dados de sobra.',c:'Cada questão vale o mesmo e o erro não anula acerto. Não há desconto em geral.',d:'Leia o comando antes do texto, pratique leitura rápida e acompanhe informativos de jurisprudência. Marque tudo: não há penalidade.'},
{n:'FCC',f:'Múltipla escolha, 5 alternativas',p:'Letra da lei e doutrina clássica, com questões objetivas e linguagem formal.',g:'Comandos com "exceto", "incorreta" e "não se aplica"; alternativas que misturam dois artigos; números e prazos exatos.',c:'Acerto soma, erro não desconta em geral. Confirme no edital.',d:'Lei seca e muitas questões da própria banca. Sublinhe o comando e os prazos numéricos.'},
{n:'Vunesp',f:'Múltipla escolha, 4 ou 5 alternativas',p:'Letra da lei, texto direto e Português com forte peso em interpretação e gramática aplicada.',g:'Alternativas bem redigidas, que pedem atenção ao vocabulário do texto; pegadinhas de pontuação e regência.',c:'Sem desconto por erro em geral. Verifique o edital.',d:'Treine interpretação de texto todos os dias e estude a lei em ordem, sem pular artigos.'},
{n:'Quadrix',f:'Certo/Errado ou múltipla escolha, conforme o edital',p:'Provas para conselhos profissionais e entidades. Costuma cobrar letra da lei e conteúdos específicos da área.',g:'Itens em que uma palavra muda o sentido; atenção ao formato de cada prova.',c:'O critério varia: em provas Certo/Errado pode haver desconto. Leia o edital com atenção.',d:'Descubra o formato antes de estudar e faça provas anteriores do mesmo órgão.'},
{n:'IADES',f:'Múltipla escolha, 5 alternativas',p:'Muito presente em concursos do Distrito Federal. Cobra letra da lei e legislação local, com questões diretas.',g:'Detalhes da legislação distrital e alternativas que trocam números e prazos.',c:'Costuma não descontar erro. Confirme no edital.',d:'Inclua a legislação local no plano e revise leis com frequência.'},
{n:'AOCP',f:'Múltipla escolha, 5 alternativas',p:'Letra da lei e questões diretas. Aparece em concursos de várias áreas, inclusive segurança pública.',g:'Comandos como "assinale a incorreta"; trocas de termos próximos na lei.',c:'Em geral, sem desconto por erro. Veja o edital.',d:'Faça de 15 a 20 questões por dia da banca e anote os erros no caderno.'}];
const SEED=[{"w":1,"m":"Constitucional","c":"Constituição: conceito, estrutura e classificação; Poder Constituinte","b":"Português: Interpretação de textos","r":[]},{"w":1,"m":"Constitucional","c":"Princípios fundamentais da República","b":"Português: Tipologia textual","r":[["1d","Constituição: conceito, estrutura e classificação; Poder Constituinte"]]},{"w":1,"m":"Constitucional","c":"Direitos e garantias individuais e coletivos","b":"Português: Ortografia","r":[["1d","Princípios fundamentais da República"]]},{"w":1,"m":"Constitucional","c":"Direitos sociais e nacionalidade","b":"Português: Acentuação gráfica","r":[["1d","Direitos e garantias individuais e coletivos"]]},{"w":1,"m":"Constitucional","c":"Direitos políticos e partidos políticos","b":"Português: Crase","r":[["1d","Direitos sociais e nacionalidade"]]},{"w":1,"m":"Constitucional","c":"Remédios constitucionais (HC, MS, MI, habeas data, ação popular)","b":"Português: Classes de palavras","r":[["1d","Direitos políticos e partidos políticos"]]},{"w":1,"m":"Revisão","c":"Revisão de Constitucional (semana 1) + 30 questões","b":"Redação: ler uma redação nota alta e identificar a estrutura","r":[["1d","Remédios constitucionais (HC, MS, MI, habeas data, ação popular)"]]},{"w":2,"m":"Constitucional","c":"Organização do Estado: União, Estados, DF e Municípios","b":"Português: Formação e emprego de palavras","r":[["1d","Revisão de Constitucional (semana 1) + 30 questões"],["7d","Constituição: conceito, estrutura e classificação; Poder Constituinte"]]},{"w":2,"m":"Constitucional","c":"Repartição de competências","b":"Português: Sintaxe da oração","r":[["1d","Organização do Estado: União, Estados, DF e Municípios"],["7d","Princípios fundamentais da República"]]},{"w":2,"m":"Constitucional","c":"Intervenção e Administração Pública","b":"Português: Sintaxe do período","r":[["1d","Repartição de competências"],["7d","Direitos e garantias individuais e coletivos"]]},{"w":2,"m":"Constitucional","c":"Servidores públicos e militares","b":"Português: Pontuação","r":[["1d","Intervenção e Administração Pública"],["7d","Direitos sociais e nacionalidade"]]},{"w":2,"m":"Constitucional","c":"Poderes Legislativo e Executivo","b":"Português: Concordância nominal","r":[["1d","Servidores públicos e militares"],["7d","Direitos políticos e partidos políticos"]]},{"w":2,"m":"Constitucional","c":"Poder Judiciário, funções essenciais à Justiça e defesa do Estado","b":"Português: Concordância verbal","r":[["1d","Poderes Legislativo e Executivo"],["7d","Remédios constitucionais (HC, MS, MI, habeas data, ação popular)"]]},{"w":2,"m":"Revisão","c":"Revisão geral de Constitucional + simulado de 40 questões","b":"Redação: escrever a 1ª dissertação (15 a 30 linhas), sem consulta","r":[["1d","Poder Judiciário, funções essenciais à Justiça e defesa do Estado"],["7d","Revisão de Constitucional (semana 1) + 30 questões"]]},{"w":3,"m":"Administrativo","c":"Regime jurídico-administrativo e princípios","b":"Português: Regência nominal e verbal","r":[["1d","Revisão geral de Constitucional + simulado de 40 questões"],["7d","Organização do Estado: União, Estados, DF e Municípios"]]},{"w":3,"m":"Administrativo","c":"Poderes e deveres da Administração; uso e abuso de poder","b":"Português: Colocação pronominal","r":[["1d","Regime jurídico-administrativo e princípios"],["7d","Repartição de competências"]]},{"w":3,"m":"Administrativo","c":"Organização administrativa (administração direta e indireta)","b":"Português: Equivalência e transformação de estruturas","r":[["1d","Poderes e deveres da Administração; uso e abuso de poder"],["7d","Intervenção e Administração Pública"]]},{"w":3,"m":"Administrativo","c":"Atos administrativos","b":"Português: Paralelismo sintático","r":[["1d","Organização administrativa (administração direta e indireta)"],["7d","Servidores públicos e militares"]]},{"w":3,"m":"Administrativo","c":"Responsabilidade civil do Estado","b":"Português: Sinonímia e antonímia","r":[["1d","Atos administrativos"],["7d","Poderes Legislativo e Executivo"]]},{"w":3,"m":"Administrativo","c":"Agentes públicos: cargo, concurso, remuneração, greve, acumulação","b":"Português: Correspondência oficial (Manual de Redação)","r":[["1d","Responsabilidade civil do Estado"],["7d","Poder Judiciário, funções essenciais à Justiça e defesa do Estado"]]},{"w":3,"m":"Revisão","c":"Revisão de Administrativo (semana 3) + 30 questões","b":"Redação: reescrever a anterior corrigindo desvios","r":[["1d","Agentes públicos: cargo, concurso, remuneração, greve, acumulação"],["7d","Revisão geral de Constitucional + simulado de 40 questões"]]},{"w":4,"m":"Administrativo","c":"Improbidade administrativa (Lei 8.429/92)","b":"Português: Interpretação de textos (questões)","r":[["1d","Revisão de Administrativo (semana 3) + 30 questões"],["7d","Regime jurídico-administrativo e princípios"]]},{"w":4,"m":"Administrativo","c":"Processo administrativo (Lei 9.784/99)","b":"Português: Crase e pontuação (questões)","r":[["1d","Improbidade administrativa (Lei 8.429/92)"],["7d","Poderes e deveres da Administração; uso e abuso de poder"]]},{"w":4,"m":"Administrativo","c":"Licitações e contratos (Lei 14.133/21)","b":"Português: Concordância e regência (questões)","r":[["1d","Processo administrativo (Lei 9.784/99)"],["7d","Organização administrativa (administração direta e indireta)"]]},{"w":4,"m":"Administrativo","c":"Serviços públicos, concessão, permissão e PPP","b":"Português: Sintaxe (questões)","r":[["1d","Licitações e contratos (Lei 14.133/21)"],["7d","Atos administrativos"]]},{"w":4,"m":"Administrativo","c":"Controle da Administração","b":"Português: Reescrita de frases (questões)","r":[["1d","Serviços públicos, concessão, permissão e PPP"],["7d","Responsabilidade civil do Estado"]]},{"w":4,"m":"Administrativo","c":"Bens públicos e Lei de Acesso à Informação","b":"Português: Redação: estrutura da dissertação","r":[["1d","Controle da Administração"],["7d","Agentes públicos: cargo, concurso, remuneração, greve, acumulação"]]},{"w":4,"m":"Revisão","c":"Revisão de Administrativo + simulado Constitucional/Administrativo (50 questões)","b":"Redação: escrever 2ª dissertação e autocorrigir pelos 5 critérios do edital","r":[["1d","Bens públicos e Lei de Acesso à Informação"],["7d","Revisão de Administrativo (semana 3) + 30 questões"]]},{"w":5,"m":"Penal","c":"Princípios do Direito Penal; lei penal (interpretação e vigência)","b":"Português: 20 questões de interpretação","r":[["1d","Revisão de Administrativo + simulado Constitucional/Administrativo (50 questões)"],["7d","Improbidade administrativa (Lei 8.429/92)"]]},{"w":5,"m":"Penal","c":"Lei penal no tempo e no espaço; territorialidade","b":"Português: 20 questões de gramática (crase, pontuação)","r":[["1d","Princípios do Direito Penal; lei penal (interpretação e vigência)"],["7d","Processo administrativo (Lei 9.784/99)"]]},{"w":5,"m":"Penal","c":"Teoria do crime: fato típico (conduta, resultado, nexo, dolo e culpa)","b":"Português: 20 questões de concordância e regência","r":[["1d","Lei penal no tempo e no espaço; territorialidade"],["7d","Licitações e contratos (Lei 14.133/21)"],["30d","Constituição: conceito, estrutura e classificação; Poder Constituinte"]]},{"w":5,"m":"Penal","c":"Ilicitude e culpabilidade","b":"Português: 20 questões de sintaxe e reescrita","r":[["1d","Teoria do crime: fato típico (conduta, resultado, nexo, dolo e culpa)"],["7d","Serviços públicos, concessão, permissão e PPP"],["30d","Princípios fundamentais da República"]]},{"w":5,"m":"Penal","c":"Iter criminis, tentativa, erros e concurso de pessoas","b":"Português: 20 questões mistas","r":[["1d","Ilicitude e culpabilidade"],["7d","Controle da Administração"],["30d","Direitos e garantias individuais e coletivos"]]},{"w":5,"m":"Penal","c":"Penas: privativas de liberdade, restritivas, multa e aplicação","b":"Redação: treino de argumentação (repertório e conectivos)","r":[["1d","Iter criminis, tentativa, erros e concurso de pessoas"],["7d","Bens públicos e Lei de Acesso à Informação"],["30d","Direitos sociais e nacionalidade"]]},{"w":5,"m":"Revisão","c":"Revisão de Penal (parte geral) + 30 questões","b":"Redação: escrever 3ª dissertação","r":[["1d","Penas: privativas de liberdade, restritivas, multa e aplicação"],["7d","Revisão de Administrativo + simulado Constitucional/Administrativo (50 questões)"],["30d","Direitos políticos e partidos políticos"]]},{"w":6,"m":"Penal","c":"Concurso de crimes, sursis, livramento condicional e extinção da punibilidade","b":"Português: 20 questões de interpretação","r":[["1d","Revisão de Penal (parte geral) + 30 questões"],["7d","Princípios do Direito Penal; lei penal (interpretação e vigência)"],["30d","Remédios constitucionais (HC, MS, MI, habeas data, ação popular)"]]},{"w":6,"m":"Penal","c":"Crimes contra a pessoa","b":"Português: 20 questões de gramática (crase, pontuação)","r":[["1d","Concurso de crimes, sursis, livramento condicional e extinção da punibilidade"],["7d","Lei penal no tempo e no espaço; territorialidade"],["30d","Revisão de Constitucional (semana 1) + 30 questões"]]},{"w":6,"m":"Penal","c":"Crimes contra o patrimônio","b":"Português: 20 questões de concordância e regência","r":[["1d","Crimes contra a pessoa"],["7d","Teoria do crime: fato típico (conduta, resultado, nexo, dolo e culpa)"],["30d","Organização do Estado: União, Estados, DF e Municípios"]]},{"w":6,"m":"Penal","c":"Crimes contra a dignidade sexual, incolumidade pública e paz pública","b":"Português: 20 questões de sintaxe e reescrita","r":[["1d","Crimes contra o patrimônio"],["7d","Ilicitude e culpabilidade"],["30d","Repartição de competências"]]},{"w":6,"m":"Penal","c":"Crimes contra a fé pública, administração pública e Estado Democrático de Direito","b":"Português: 20 questões mistas","r":[["1d","Crimes contra a dignidade sexual, incolumidade pública e paz pública"],["7d","Iter criminis, tentativa, erros e concurso de pessoas"],["30d","Intervenção e Administração Pública"]]},{"w":6,"m":"Leis especiais","c":"Abuso de Autoridade (13.869/19), Racismo (7.716/89) e ECA (ato infracional)","b":"Redação: treino de argumentação (repertório e conectivos)","r":[["1d","Crimes contra a fé pública, administração pública e Estado Democrático de Direito"],["7d","Penas: privativas de liberdade, restritivas, multa e aplicação"],["30d","Servidores públicos e militares"]]},{"w":6,"m":"Revisão","c":"Revisão de Penal + simulado de 40 questões","b":"Redação: 4ª dissertação cronometrada (1h)","r":[["1d","Abuso de Autoridade (13.869/19), Racismo (7.716/89) e ECA (ato infracional)"],["7d","Revisão de Penal (parte geral) + 30 questões"],["30d","Poderes Legislativo e Executivo"]]},{"w":7,"m":"Leis especiais","c":"Crimes Hediondos, Tortura e Crimes de Trânsito","b":"Português: 20 questões de interpretação","r":[["1d","Revisão de Penal + simulado de 40 questões"],["7d","Concurso de crimes, sursis, livramento condicional e extinção da punibilidade"],["30d","Poder Judiciário, funções essenciais à Justiça e defesa do Estado"]]},{"w":7,"m":"Leis especiais","c":"Crimes Ambientais, Estatuto do Desarmamento e Lei de Drogas","b":"Português: 20 questões de gramática (crase, pontuação)","r":[["1d","Crimes Hediondos, Tortura e Crimes de Trânsito"],["7d","Crimes contra a pessoa"],["30d","Revisão geral de Constitucional + simulado de 40 questões"]]},{"w":7,"m":"Leis especiais","c":"Maria da Penha, Organizações Criminosas e Identificação Criminal","b":"Português: 20 questões de concordância e regência","r":[["1d","Crimes Ambientais, Estatuto do Desarmamento e Lei de Drogas"],["7d","Crimes contra o patrimônio"],["30d","Regime jurídico-administrativo e princípios"]]},{"w":7,"m":"Processo Penal","c":"Princípios, sistemas, inquérito policial, TCO e ANPP","b":"Português: 20 questões de sintaxe e reescrita","r":[["1d","Maria da Penha, Organizações Criminosas e Identificação Criminal"],["7d","Crimes contra a dignidade sexual, incolumidade pública e paz pública"],["30d","Poderes e deveres da Administração; uso e abuso de poder"]]},{"w":7,"m":"Processo Penal","c":"Ação penal, jurisdição, competência e provas","b":"Português: 20 questões mistas","r":[["1d","Princípios, sistemas, inquérito policial, TCO e ANPP"],["7d","Crimes contra a fé pública, administração pública e Estado Democrático de Direito"],["30d","Organização administrativa (administração direta e indireta)"]]},{"w":7,"m":"Processo Penal","c":"Prisões, medidas cautelares, liberdade provisória e medidas assecuratórias","b":"Redação: treino de argumentação (repertório e conectivos)","r":[["1d","Ação penal, jurisdição, competência e provas"],["7d","Abuso de Autoridade (13.869/19), Racismo (7.716/89) e ECA (ato infracional)"],["30d","Atos administrativos"]]},{"w":7,"m":"Revisão","c":"Revisão de Leis especiais e Processo Penal + 30 questões","b":"Redação: 5ª dissertação cronometrada","r":[["1d","Prisões, medidas cautelares, liberdade provisória e medidas assecuratórias"],["7d","Revisão de Penal + simulado de 40 questões"],["30d","Responsabilidade civil do Estado"]]},{"w":8,"m":"Processo Penal","c":"Procedimentos, nulidades; Prisão Temporária, Juizados Especiais e Interceptação","b":"Português: 20 questões de interpretação","r":[["1d","Revisão de Leis especiais e Processo Penal + 30 questões"],["7d","Crimes Hediondos, Tortura e Crimes de Trânsito"],["30d","Agentes públicos: cargo, concurso, remuneração, greve, acumulação"]]},{"w":8,"m":"Penal Militar","c":"Aplicação da lei penal militar, crime, imputabilidade e penas","b":"Português: 20 questões de gramática (crase, pontuação)","r":[["1d","Procedimentos, nulidades; Prisão Temporária, Juizados Especiais e Interceptação"],["7d","Crimes Ambientais, Estatuto do Desarmamento e Lei de Drogas"],["30d","Revisão de Administrativo (semana 3) + 30 questões"]]},{"w":8,"m":"Penal Militar","c":"Crimes militares em tempo de paz e extinção da punibilidade","b":"Português: 20 questões de concordância e regência","r":[["1d","Aplicação da lei penal militar, crime, imputabilidade e penas"],["7d","Maria da Penha, Organizações Criminosas e Identificação Criminal"],["30d","Improbidade administrativa (Lei 8.429/92)"]]},{"w":8,"m":"Processo Penal Militar","c":"Polícia judiciária militar, IPM e ação penal militar","b":"Português: 20 questões de sintaxe e reescrita","r":[["1d","Crimes militares em tempo de paz e extinção da punibilidade"],["7d","Princípios, sistemas, inquérito policial, TCO e ANPP"],["30d","Processo administrativo (Lei 9.784/99)"]]},{"w":8,"m":"Processo Penal Militar","c":"Processo, atos probatórios, nulidades e recursos","b":"Português: 20 questões mistas","r":[["1d","Polícia judiciária militar, IPM e ação penal militar"],["7d","Ação penal, jurisdição, competência e provas"],["30d","Licitações e contratos (Lei 14.133/21)"]]},{"w":8,"m":"Revisão","c":"Revisão dos pontos fracos (use seu caderno de erros)","b":"Redação: treino de argumentação (repertório e conectivos)","r":[["1d","Processo, atos probatórios, nulidades e recursos"],["7d","Prisões, medidas cautelares, liberdade provisória e medidas assecuratórias"],["30d","Serviços públicos, concessão, permissão e PPP"]]},{"w":8,"m":"Revisão","c":"SIMULADO FINAL completo, cronometrado, + correção","b":"Redação: 6ª dissertação cronometrada, em folha de prova","r":[["1d","Revisão dos pontos fracos (use seu caderno de erros)"],["7d","Revisão de Leis especiais e Processo Penal + 30 questões"],["30d","Controle da Administração"]]},{"w":9,"m":"Constitucional","c":"Questões: direitos fundamentais, organização do Estado e competências","b":"Português: interpretação de textos (questões)","r":[["1d","SIMULADO FINAL completo, cronometrado, + correção"],["7d","Procedimentos, nulidades; Prisão Temporária, Juizados Especiais e Interceptação"],["30d","Bens públicos e Lei de Acesso à Informação"]]},{"w":9,"m":"Constitucional","c":"Questões: Poderes, Administração Pública, servidores e militares","b":"Português: gramática (crase, pontuação)","r":[["1d","Questões: direitos fundamentais, organização do Estado e competências"],["7d","Aplicação da lei penal militar, crime, imputabilidade e penas"],["30d","Revisão de Administrativo + simulado Constitucional/Administrativo (50 questões)"]]},{"w":9,"m":"Administrativo","c":"Questões: princípios, poderes, atos e organização administrativa","b":"Português: concordância e regência","r":[["1d","Questões: Poderes, Administração Pública, servidores e militares"],["7d","Crimes militares em tempo de paz e extinção da punibilidade"],["30d","Princípios do Direito Penal; lei penal (interpretação e vigência)"]]},{"w":9,"m":"Administrativo","c":"Questões: licitações, improbidade, processo administrativo e responsabilidade civil","b":"Português: sintaxe e reescrita","r":[["1d","Questões: princípios, poderes, atos e organização administrativa"],["7d","Polícia judiciária militar, IPM e ação penal militar"],["30d","Lei penal no tempo e no espaço; territorialidade"]]},{"w":9,"m":"Português","c":"Português: bateria de questões por banca (AOCP)","b":"Redação: dissertação cronometrada","r":[["1d","Questões: licitações, improbidade, processo administrativo e responsabilidade civil"],["7d","Processo, atos probatórios, nulidades e recursos"],["30d","Teoria do crime: fato típico (conduta, resultado, nexo, dolo e culpa)"]]},{"w":9,"m":"Português","c":"Português: refazer questões erradas do caderno de erros","b":"Redação: reescrever com correções","r":[["1d","Português: bateria de questões por banca (AOCP)"],["7d","Revisão dos pontos fracos (use seu caderno de erros)"],["30d","Ilicitude e culpabilidade"]]},{"w":9,"m":"Revisão","c":"Simulado Constitucional/Administrativo (50 questões) + correção","b":"Redação: 7ª dissertação autocorrigida","r":[["1d","Português: refazer questões erradas do caderno de erros"],["7d","SIMULADO FINAL completo, cronometrado, + correção"],["30d","Iter criminis, tentativa, erros e concurso de pessoas"]]},{"w":10,"m":"Penal","c":"Questões: parte geral (princípios, teoria do crime, penas)","b":"Português: interpretação de textos (questões)","r":[["1d","Simulado Constitucional/Administrativo (50 questões) + correção"],["7d","Questões: direitos fundamentais, organização do Estado e competências"],["30d","Penas: privativas de liberdade, restritivas, multa e aplicação"]]},{"w":10,"m":"Penal","c":"Questões: crimes contra a pessoa e o patrimônio","b":"Português: gramática (crase, pontuação)","r":[["1d","Questões: parte geral (princípios, teoria do crime, penas)"],["7d","Questões: Poderes, Administração Pública, servidores e militares"],["30d","Revisão de Penal (parte geral) + 30 questões"]]},{"w":10,"m":"Penal","c":"Questões: dignidade sexual, fé pública, administração pública","b":"Português: concordância e regência","r":[["1d","Questões: crimes contra a pessoa e o patrimônio"],["7d","Questões: princípios, poderes, atos e organização administrativa"],["30d","Concurso de crimes, sursis, livramento condicional e extinção da punibilidade"]]},{"w":10,"m":"Leis especiais","c":"Questões: Abuso de Autoridade, Racismo, ECA, Hediondos, Tortura","b":"Português: sintaxe e reescrita","r":[["1d","Questões: dignidade sexual, fé pública, administração pública"],["7d","Questões: licitações, improbidade, processo administrativo e responsabilidade civil"],["30d","Crimes contra a pessoa"]]},{"w":10,"m":"Leis especiais","c":"Questões: Trânsito, Ambientais, Desarmamento, Drogas, Maria da Penha, Organizações Criminosas","b":"Português: questões mistas","r":[["1d","Questões: Abuso de Autoridade, Racismo, ECA, Hediondos, Tortura"],["7d","Português: bateria de questões por banca (AOCP)"],["30d","Crimes contra o patrimônio"]]},{"w":10,"m":"Português","c":"Português: bateria de questões por banca (AOCP)","b":"Redação: 8ª dissertação cronometrada","r":[["1d","Questões: Trânsito, Ambientais, Desarmamento, Drogas, Maria da Penha, Organizações Criminosas"],["7d","Português: refazer questões erradas do caderno de erros"],["30d","Crimes contra a dignidade sexual, incolumidade pública e paz pública"]]},{"w":10,"m":"Revisão","c":"Simulado Penal + Leis especiais (50 questões) + correção","b":"Redação: refazer pontos fracos da 8ª","r":[["1d","Português: bateria de questões por banca (AOCP)"],["7d","Simulado Constitucional/Administrativo (50 questões) + correção"],["30d","Crimes contra a fé pública, administração pública e Estado Democrático de Direito"]]},{"w":11,"m":"Processo Penal","c":"Questões: princípios, inquérito policial, TCO, ANPP e ação penal","b":"Português: interpretação de textos (questões)","r":[["1d","Simulado Penal + Leis especiais (50 questões) + correção"],["7d","Questões: parte geral (princípios, teoria do crime, penas)"],["30d","Abuso de Autoridade (13.869/19), Racismo (7.716/89) e ECA (ato infracional)"]]},{"w":11,"m":"Processo Penal","c":"Questões: jurisdição, competência e provas","b":"Português: gramática (crase, pontuação)","r":[["1d","Questões: princípios, inquérito policial, TCO, ANPP e ação penal"],["7d","Questões: crimes contra a pessoa e o patrimônio"],["30d","Revisão de Penal + simulado de 40 questões"]]},{"w":11,"m":"Processo Penal","c":"Questões: prisões, cautelares, procedimentos e nulidades","b":"Português: concordância e regência","r":[["1d","Questões: jurisdição, competência e provas"],["7d","Questões: dignidade sexual, fé pública, administração pública"],["30d","Crimes Hediondos, Tortura e Crimes de Trânsito"]]},{"w":11,"m":"Penal Militar","c":"Questões: Código Penal Militar (aplicação da lei, crimes militares, penas)","b":"Português: sintaxe e reescrita","r":[["1d","Questões: prisões, cautelares, procedimentos e nulidades"],["7d","Questões: Abuso de Autoridade, Racismo, ECA, Hediondos, Tortura"],["30d","Crimes Ambientais, Estatuto do Desarmamento e Lei de Drogas"]]},{"w":11,"m":"Processo Penal Militar","c":"Questões: IPM, ação penal militar, provas, nulidades e recursos","b":"Português: questões mistas","r":[["1d","Questões: Código Penal Militar (aplicação da lei, crimes militares, penas)"],["7d","Questões: Trânsito, Ambientais, Desarmamento, Drogas, Maria da Penha, Organizações Criminosas"],["30d","Maria da Penha, Organizações Criminosas e Identificação Criminal"]]},{"w":11,"m":"Português","c":"Português: bateria de questões por banca (AOCP)","b":"Redação: 9ª dissertação cronometrada","r":[["1d","Questões: IPM, ação penal militar, provas, nulidades e recursos"],["7d","Português: bateria de questões por banca (AOCP)"],["30d","Princípios, sistemas, inquérito policial, TCO e ANPP"]]},{"w":11,"m":"Revisão","c":"Simulado Processo Penal + Penal Militar (50 questões) + correção","b":"Redação: revisar estrutura e conectivos","r":[["1d","Português: bateria de questões por banca (AOCP)"],["7d","Simulado Penal + Leis especiais (50 questões) + correção"],["30d","Ação penal, jurisdição, competência e provas"]]},{"w":12,"m":"Revisão","c":"Pontos fracos: Constitucional e Administrativo (caderno de erros)","b":"Português: questões mistas","r":[["1d","Simulado Processo Penal + Penal Militar (50 questões) + correção"],["7d","Questões: princípios, inquérito policial, TCO, ANPP e ação penal"],["30d","Prisões, medidas cautelares, liberdade provisória e medidas assecuratórias"]]},{"w":12,"m":"Revisão","c":"Pontos fracos: Penal e Leis especiais (caderno de erros)","b":"Português: gramática (questões)","r":[["1d","Pontos fracos: Constitucional e Administrativo (caderno de erros)"],["7d","Questões: jurisdição, competência e provas"],["30d","Revisão de Leis especiais e Processo Penal + 30 questões"]]},{"w":12,"m":"Revisão","c":"Pontos fracos: Processo Penal, Penal Militar e Processo Penal Militar","b":"Português: interpretação (questões)","r":[["1d","Pontos fracos: Penal e Leis especiais (caderno de erros)"],["7d","Questões: prisões, cautelares, procedimentos e nulidades"],["30d","Procedimentos, nulidades; Prisão Temporária, Juizados Especiais e Interceptação"]]},{"w":12,"m":"Revisão","c":"Revisão geral de Português e resumos de leis","b":"Redação: 10ª dissertação cronometrada","r":[["1d","Pontos fracos: Processo Penal, Penal Militar e Processo Penal Militar"],["7d","Questões: Código Penal Militar (aplicação da lei, crimes militares, penas)"],["30d","Aplicação da lei penal militar, crime, imputabilidade e penas"]]},{"w":12,"m":"Revisão","c":"Revisão relâmpago de todas as matérias (mapas mentais)","b":"Redação: refazer a 10ª corrigindo desvios","r":[["1d","Revisão geral de Português e resumos de leis"],["7d","Questões: IPM, ação penal militar, provas, nulidades e recursos"],["30d","Crimes militares em tempo de paz e extinção da punibilidade"]]},{"w":12,"m":"Revisão","c":"Revisão dos pontos fracos e descanso ativo","b":"Redação: leitura de redações nota alta","r":[["1d","Revisão relâmpago de todas as matérias (mapas mentais)"],["7d","Português: bateria de questões por banca (AOCP)"],["30d","Polícia judiciária militar, IPM e ação penal militar"]]},{"w":12,"m":"Revisão","c":"SIMULADO FINAL completo, cronometrado, + correção","b":"Redação: 11ª dissertação em folha de prova","r":[["1d","Revisão dos pontos fracos e descanso ativo"],["7d","Simulado Processo Penal + Penal Militar (50 questões) + correção"],["30d","Processo, atos probatórios, nulidades e recursos"]]}];
let DB,OV=null,UI={tab:'prep',user:'Anna',wk:1,fm:'',fs:'',bq:'',open:false,busy:false,cf:false,msg:'',activeDayId:'',activeTopicId:'',feedback:''},DLX=null,SMP;
const TIMER_KEY='foco_study_timer_v1';
function seed(){return SEED.map((x,i)=>({id:uid(),d:addD(START,i),m:x.m,g:gh(x.w),min:0,q:0,a:0,tp:[{id:uid(),t:'Novo: '+x.c,d:0,observacoes:'',tempoEstudado:0},{id:uid(),t:x.b,d:0,observacoes:'',tempoEstudado:0}].concat(x.r.map(r=>({id:uid(),t:'Rev. '+r[0]+': '+r[1],d:0,observacoes:'',tempoEstudado:0})))}))}
const ufresh=()=>({days:seed(),prep:{chk:{},cust:[],meta:1.5,dq:30,da:0},errs:[]});
function fresh(){return{set:{},chat:[],u:{Anna:ufresh(),Eduardo:ufresh()}}}
function migrate(db){
 ['Anna','Eduardo'].forEach(name=>{
  if(!db.u||!db.u[name])return;
  const user=db.u[name];
  user.days=(user.days||[]).map(day=>{
   day.min=Number(day.min)||0;
   day.tp=(day.tp||[]).map(topic=>{
    topic.d=topic.d?1:0;
    topic.observacoes=typeof topic.observacoes=='string'?topic.observacoes:'';
    topic.tempoEstudado=Number(topic.tempoEstudado)||0;
    return topic;
   });
   return day;
  });
 });
 return db;
}
function load(){try{const x=JSON.parse(localStorage.getItem(KEY));if(x&&x.u)return migrate(Object.assign(fresh(),x))}catch(e){}return fresh()}
function save(){try{localStorage.setItem(KEY,JSON.stringify(DB))}catch(e){UI.msg='⚠ Armazenamento do navegador cheio. Exporte um backup.'}}
DB=load();const cu=()=>OV||(UI.user=='Eduardo'?'Eduardo':'Anna'),withU=(n,f)=>{OV=n;try{return f()}finally{OV=null}};const S={};['set','chat'].forEach(k=>Object.defineProperty(S,k,{get:()=>DB[k],set:v=>{DB[k]=v}}));['days','prep','errs'].forEach(k=>Object.defineProperty(S,k,{get:()=>DB.u[cu()][k],set:v=>{DB.u[cu()][k]=v}}));
const weekOf=d=>Math.floor(diff(START,d)/7)+1;
const sortDays=()=>S.days.sort((a,b)=>a.d<b.d?-1:1);
const dayBy=d=>S.days.find(x=>x.d==d);
(()=>{const w=weekOf(TODAY);UI.wk=w>=1&&w<=12?w:1;if(TODAY>PREPD)UI.tab='cron'})();
function topicSeconds(D){return D.reduce((sum,d)=>sum+d.tp.reduce((n,t)=>n+(Number(t.tempoEstudado)||0),0),0)}
function met(u){const X=DB.u[u],D=X.days,P=X.prep,E=X.errs,pn=PREPS.filter((_,i)=>P.chk['d'+i]).length+P.cust.filter(c=>c.d).length;return{dn:D.reduce((a,d)=>a+d.tp.filter(t=>t.d).length,0),tp:D.reduce((a,d)=>a+d.tp.length,0),mn:D.reduce((a,d)=>a+d.min,0)+topicSeconds(D)/60,gm:D.reduce((a,d)=>a+d.g*60,0),q:D.reduce((a,d)=>a+d.q,0),a:D.reduce((a,d)=>a+d.a,0),er:E.length,ep:E.filter(e=>e.s!='Dominada').length,pp:pct(pn,PREPS.length+P.cust.length)}}
function vBoth(){const N=['Anna','Eduardo'],M={Anna:met('Anna'),Eduardo:met('Eduardo')},rows=[['Tópicos concluídos',m=>pct(m.dn,m.tp),m=>m.dn+' de '+m.tp],['Horas líquidas × meta',m=>pct(m.mn,m.gm),m=>(m.mn/60).toFixed(1)+'h de '+(m.gm/60).toFixed(0)+'h'],['Taxa de acerto',m=>pct(m.a,m.q),m=>m.a+'/'+m.q+' questões'],['Checklist de 08/12',m=>m.pp,m=>m.pp+'% feito'],['Erros dominados',m=>pct(m.er-m.ep,m.er),m=>(m.er-m.ep)+' de '+m.er]];
 const cmp=r=>N.map((u,i)=>`<div class="cmp"><span>${u}</span><div class="bar ${i?'b2':''}"><i style="width:${Math.min(100,r[1](M[u]))}%"></i></div><b>${r[1](M[u])}%</b><span class="mut">${r[2](M[u])}</span></div>`).join('');
 const wm=(u,w)=>{const D=DB.u[u].days.filter(d=>weekOf(d.d)==w),tp=D.reduce((a,d)=>a+d.tp.length,0),dn=D.reduce((a,d)=>a+d.tp.filter(t=>t.d).length,0),q=D.reduce((a,d)=>a+d.q,0),a=D.reduce((x,d)=>x+d.a,0),minutes=D.reduce((x,d)=>x+d.min,0)+topicSeconds(D)/60;return[pct(dn,tp)+'%',minutes.toFixed(1)+'h',q?pct(a,q)+'%':'—']};
 const ws=[...new Set(N.flatMap(u=>DB.u[u].days.map(d=>weekOf(d.d))))].sort((x,y)=>x-y);
 const lead=pct(M.Anna.dn,M.Anna.tp)-pct(M.Eduardo.dn,M.Eduardo.tp);
 return`<h1>Visão geral · Anna &amp; Eduardo</h1><p class="mut">Comparativo com os dados salvos neste navegador. Para comparar aparelhos diferentes, exporte um perfil e importe no aparelho do outro (Dados e privacidade).</p>
 <div class="bento"><div class="card wide"><span class="mut">Progresso conjunto dos tópicos</span><b>${pct(M.Anna.dn+M.Eduardo.dn,M.Anna.tp+M.Eduardo.tp)}%</b><div class="bar"><i style="width:${pct(M.Anna.dn+M.Eduardo.dn,M.Anna.tp+M.Eduardo.tp)}%"></i></div><span class="mut">${lead==0?'Os dois estão empatados.':(lead>0?'Anna':'Eduardo')+' está '+Math.abs(lead)+' ponto(s) percentual(is) à frente.'}</span></div>
 ${N.map(u=>{const d=DB.u[u].days.find(x=>x.d==TODAY);return`<div class="card"><span class="mut">Hoje · ${u}</span><b style="font-size:1.1rem">${d?esc(d.m||'Sem matéria'):'Sem estudo'}</b><span class="mut">${d?d.tp.filter(t=>t.d).length+'/'+d.tp.length+' tópicos':''}</span></div>`}).join('')}</div>
 <div class="grid">${rows.map(r=>`<div class="card"><h3>${r[0]}</h3>${cmp(r)}</div>`).join('')}</div>
 <h2>Por semana</h2><div class="card" style="overflow-x:auto"><table><tr><th>Semana</th><th colspan="3">Anna (tópicos · horas · acerto)</th><th colspan="3">Eduardo (tópicos · horas · acerto)</th></tr>${ws.map(w=>`<tr><td>S${w}</td>${wm('Anna',w).map(x=>`<td>${x}</td>`).join('')}${wm('Eduardo',w).map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</table></div>`}
function render(){
 const B=UI.user=='both',T=B?[['ov','Visão geral'],['banca','Bancas'],['set','Dados e privacidade']]:[['prep','Preparação 08/12'],['cron','Cronograma'],['materiais','Materiais'],['err','Caderno de erros'],['banca','Bancas'],['set','Dados e privacidade']];
 if(UI.activeTopicId)T.splice(3,0,['conteudo','Conteúdo']);
 if(!T.some(t=>t[0]==UI.tab))UI.tab=T[0][0];
 $('app').innerHTML=`<header><div class="logo">Foco<i>.</i> Anna &amp; Eduardo</div><div class="seg">${[['Anna','Anna'],['Eduardo','Eduardo'],['both','Visão geral']].map(x=>`<button class="${UI.user==x[0]?'on':''}" data-a="user" data-v="${x[0]}">${x[1]}</button>`).join('')}</div></header><nav>${T.map(t=>`<button class="${UI.tab==t[0]?'on':''}" data-a="tab" data-v="${t[0]}">${t[1]}</button>`).join('')}</nav>${UI.msg?`<p class="mut">${esc(UI.msg)}</p>`:''}`+({ov:vBoth,prep:vPrep,cron:vCron,materiais:vMaterials,conteudo:vContent,err:vErr,banca:vBanca,set:vSet}[UI.tab])()}
function vPrep(){const P=S.prep,all=PREPS.map((x,i)=>({k:'d'+i,t:x[0],s:x[1],d:P.chk['d'+i]})).concat(P.cust.map(c=>({k:c.id,t:c.t,s:'',d:c.d,c:1}))),n=all.filter(x=>x.d).length,left=diff(TODAY,START);
 return`<h1>Mini preparação · 08/12/2026 <span class="tag">${cu()}</span></h1><p class="mut">${left>0?`Faltam ${left} dia(s) para o início oficial (09/12/2026).`:left==0?'O cronograma oficial começa hoje (09/12/2026).':'O cronograma oficial já começou em 09/12/2026.'} Resolva este checklist no dia anterior para começar sem atrito.</p>
 <div class="bento"><div class="card wide"><span class="mut">Checklist</span><b>${pct(n,all.length)}%</b><div class="bar"><i style="width:${pct(n,all.length)}%"></i></div><span class="mut">${n} de ${all.length} itens</span></div>
 <div class="card"><span class="mut">Meta líquida (h/dia)</span><input class="in" type="number" step=".5" min="0" data-ch="pm" value="${P.meta}"></div>
 <div class="card"><span class="mut">Diagnóstico (acertos / questões)</span><div class="row"><input class="in" type="number" min="0" data-ch="pa" value="${P.da}" style="width:64px">/<input class="in" type="number" min="0" data-ch="pq" value="${P.dq}" style="width:64px"><b style="font-size:1.1rem">${pct(P.da,P.dq)}%</b></div></div></div>
 <div class="card">${all.map(x=>`<div class="ck ${x.d?'d':''}"><input type="checkbox" data-ch="pk" data-k="${x.k}" ${x.d?'checked':''}><div style="flex:1"><b>${esc(x.t)}</b>${x.s?`<div class="mut">${esc(x.s)}</div>`:''}</div>${x.c?`<button class="ib" data-a="prm" data-v="${x.k}">✕</button>`:''}</div>`).join('')}
 <div class="row" style="margin-top:10px"><input class="in" id="pnew" placeholder="Adicionar item ao checklist" style="flex:1"><button class="b" data-a="padd">Adicionar</button></div></div>
 <div class="row" style="margin-top:14px"><button class="b p" data-a="tab" data-v="cron">Ir para o cronograma →</button><button class="b" data-a="tab" data-v="banca">Ver bancas</button></div>`}
function vCron(){const D=S.days,tp=D.reduce((a,d)=>a+d.tp.length,0),dn=D.reduce((a,d)=>a+d.tp.filter(t=>t.d).length,0),mn=D.reduce((a,d)=>a+d.min,0)+topicSeconds(D)/60,gm=D.reduce((a,d)=>a+d.g*60,0),q=D.reduce((a,d)=>a+d.q,0),a=D.reduce((x,d)=>x+d.a,0),
 ws=[...new Set(D.map(d=>weekOf(d.d)))].sort((x,y)=>x-y);if(!ws.includes(UI.wk))UI.wk=ws[0]||1;
 const wd=D.filter(d=>weekOf(d.d)==UI.wk);
 return`<h1>Cronograma <span class="tag">${cu()}</span></h1><p class="mut">Início oficial em 09/12/2026. Este cronograma é somente para consulta.</p>
 <div class="bento"><div class="card wide"><span class="mut">Progresso dos tópicos</span><b>${pct(dn,tp)}%</b><div class="bar"><i style="width:${pct(dn,tp)}%"></i></div><span class="mut">${dn} de ${tp}</span></div>
 <div class="card"><span class="mut">Horas líquidas</span><b>${(mn/60).toFixed(1)}h</b><span class="mut">meta ${(gm/60).toFixed(0)}h</span></div>
 <div class="card"><span class="mut">Taxa de acerto</span><b>${pct(a,q)}%</b><span class="mut">${a}/${q} questões</span></div></div>
 <div class="weeks">${ws.map(w=>`<button class="b wk ${w==UI.wk?'on':''}" data-a="wk" data-v="${w}">Semana ${w}</button>`).join('')}</div>
 ${wd.map(dayCard).join('')||'<p class="mut">Sem dias nesta semana.</p>'}`}
function dayCard(d){const dn=d.tp.filter(t=>t.d).length;
 return`<div class="card day ${d.d==TODAY?'today':''}"><div class="dh"><span class="tag">${fm(d.d)}</span><h3 style="flex:1;margin:0">${esc(d.m||'Sem matéria')}</h3><span class="tag">${dn}/${d.tp.length}</span></div>
 ${d.tp.map(t=>`<button type="button" class="tp topic-link ${t.d?'d':''}" data-a="open-content" data-day="${d.id}" data-topic="${t.id}" aria-label="Abrir ${esc(t.t)}"><span class="tag ${t.d?'ok':''}">${t.d?'Concluído':'Pendente'}</span><span class="t">${esc(t.t)}</span><span class="topic-arrow">Abrir ›</span></button>`).join('')||'<p class="mut">Nenhum conteúdo selecionado.</p>'}
 <div class="sr"><span>Meta: ${d.g}h</span><span>Líquidas: ${(d.min+d.tp.reduce((n,t)=>n+(Number(t.tempoEstudado)||0),0)/60).toFixed(1)} min</span><span>Questões: ${d.q}</span><span>Acertos: ${d.a}</span><span class="tag ${d.q&&d.q<10?'bad':d.q>=10?'ok':''}">${d.q?pct(d.a,d.q)+'% de acerto':'sem questões'}</span></div></div>`}
const slug=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const formatMinutes=seconds=>{const total=Math.max(0,Math.floor((Number(seconds)||0)/60));return `${Math.floor(total/60)}h ${total%60}min`};
function allTopicLocation(dayId,topicId){
 const day=S.days.find(d=>d.id==dayId),topic=day&&day.tp.find(t=>t.id==topicId);
 if(!day||!topic)return null;
 return{day,topic};
}
function setContentUrl(day,topic){
 const url=new URL(location.href);
 url.searchParams.set('materia',slug(day.m));
 url.searchParams.set('tab',slug(topic.t));
 history.replaceState(null,'',url.pathname+url.search+url.hash);
}
function openContent(dayId,topicId){
 const found=allTopicLocation(dayId,topicId);
 if(!found)return;
 UI.activeDayId=dayId;UI.activeTopicId=topicId;UI.tab='conteudo';UI.feedback='';
 setContentUrl(found.day,found.topic);save();render();
}
function initialDeepLink(){
 const params=new URLSearchParams(location.search);
 const subject=params.get('materia'),tab=params.get('tab');
 if(!subject&&!tab)return;
 const dayMatch=S.days.find(d=>!subject||slug(d.m)==subject);
 if(!dayMatch)return;
 const topic=dayMatch.tp.find(t=>tab&&slug(t.t)==tab)||dayMatch.tp[0];
 if(topic){UI.activeDayId=dayMatch.id;UI.activeTopicId=topic.id;UI.tab='conteudo';UI.wk=weekOf(dayMatch.d)}
}
function vMaterials(){
 const lessons=[];
 S.days.forEach(d=>d.tp.forEach(t=>{
  const clean=t.t.replace(/^Novo:\s*/,'').replace(/^Rev\.\s[^:]+:\s*/,'');
  const duplicate=lessons.some(x=>x.title==clean);
  if(!duplicate)lessons.push({title:clean,subject:d.m||'Estudos'});
 }));
 const cards=lessons.map(lesson=>{
  const subject=lesson.subject;
  const query=encodeURIComponent(`${lesson.title} concurso aula`);
  const pdfQuery=encodeURIComponent(`${lesson.title} PDF apostila resumo lista exercícios concurso`);
  const source=S.days.find(d=>d.tp.some(t=>t.t.includes(lesson.title)));
  const sourceTopic=source&&source.tp.find(t=>t.t.includes(lesson.title));
  const officialLink={
   Constitucional:'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm',
   Administrativo:'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2017/lei/l13153.htm',
   Penal:'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm',
   'Leis especiais':'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2019/lei/l13869.htm',
   'Processo Penal':'https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm'
  }[subject]||`https://www.google.com/search?q=${encodeURIComponent(lesson.title+' material PDF concurso')}&tbm=isch`;
  return`<article class="card resource-card">
   <div class="resource-kind">${esc(subject)}</div>
   <h3>${esc(lesson.title)}</h3>
   <p class="mut">Videoaula e materiais específicos para este conteúdo do cronograma.</p>
   <div class="resource-links">
    <a class="b p" href="https://www.youtube.com/results?search_query=${query}" target="_blank" rel="noopener">Abrir videoaula</a>
    <a class="b" href="${officialLink}" target="_blank" rel="noopener">Abrir legislação / fonte</a>
    <a class="b" href="https://www.google.com/search?q=${pdfQuery}" target="_blank" rel="noopener">Buscar PDFs</a>
    <a class="b" href="https://www.google.com/search?q=${encodeURIComponent(lesson.title+' lista de exercícios concurso')}" target="_blank" rel="noopener">Lista de exercícios</a>
    ${source&&sourceTopic?`<button class="b p" type="button" data-a="open-content" data-day="${source.id}" data-topic="${sourceTopic.id}">Abrir conteúdo desta matéria</button>`:''}
   </div>
  </article>`;
 }).join('');
 return`<h1>Materiais e videoaulas <span class="tag">${cu()}</span></h1><p class="mut">Cada aula abaixo corresponde a um conteúdo anexado no seu cronograma.</p><div class="grid resources">${cards||'<p class="mut">Nenhum conteúdo encontrado no cronograma.</p>'}</div>`;
}
function vContent(){
 const found=allTopicLocation(UI.activeDayId,UI.activeTopicId);
 if(!found){UI.activeTopicId='';UI.activeDayId='';UI.tab='cron';return vCron()}
 const {day,topic}=found;
 topic.observacoes=typeof topic.observacoes=='string'?topic.observacoes:'';
 topic.tempoEstudado=Number(topic.tempoEstudado)||0;
 const clean=topic.t.replace(/^Novo:\s*/,'').replace(/^Rev\.\s[^:]+:\s*/,'');
 const query=encodeURIComponent(`${clean} concurso aula`);
 const pdfQuery=encodeURIComponent(`${clean} PDF apostila resumo lista exercícios`);
 const tabs=day.tp.map(t=>`<button type="button" class="b ${t.id==topic.id?'p':''}" data-a="open-content" data-day="${day.id}" data-topic="${t.id}">${esc(t.t)}</button>`).join('');
 return`<h1>${esc(day.m||'Conteúdo')} <span class="tag">${topic.d?'Concluído':'Pendente'}</span></h1>
 <p class="mut">${fm(day.d)} · ${esc(topic.t)}</p>
 <div class="content-tabs" aria-label="Conteúdos desta matéria">${tabs}</div>
 <div class="grid content-layout">
  <section class="card"><h2 style="margin-top:0">Aulas e materiais</h2><p class="mut">Recursos ligados a este conteúdo ativo.</p><div class="resource-links"><a class="b p" href="https://www.youtube.com/results?search_query=${query}" target="_blank" rel="noopener">Abrir videoaula</a><a class="b" href="https://www.google.com/search?q=${pdfQuery}" target="_blank" rel="noopener">Buscar PDFs</a></div></section>
  <section class="card topic-clock"><h2 style="margin-top:0">Cronômetro desta matéria</h2><strong id="topic-timer-display">00:00:00</strong><div class="row"><button class="b p" type="button" data-a="topic-timer-start">Iniciar</button><button class="b" type="button" data-a="topic-timer-pause">Pausar</button><button class="b" type="button" data-a="topic-timer-reset">Salvar / Zerar</button></div><p class="mut" id="topic-time-saved">Tempo desta matéria: ${formatMinutes(topic.tempoEstudado)}</p></section>
  <section class="card wfull"><h2 style="margin-top:0">Observações do estudo</h2><textarea id="study-observations" class="in" rows="5" placeholder="Resumo, dúvidas e onde parou...">${esc(topic.observacoes)}</textarea><div class="row" style="margin-top:10px"><button class="b" type="button" data-a="save-observations">Salvar observações</button><button class="b p" type="button" data-a="complete-topic">${topic.d?'Matéria concluída':'Concluir Matéria do Dia'}</button></div>${UI.feedback?`<p class="completion-feedback">${esc(UI.feedback)}</p>`:''}</section>
 </div>`;
}
function catalogSubjects(){return [...new Set(SEED.map(x=>x.m))].sort((a,b)=>a.localeCompare(b,'pt-BR'))}
function catalogTopics(subject){
 const topics=[];
 SEED.filter(x=>x.m==subject).forEach(x=>{topics.push(x.c);if(x.b)topics.push(x.b);x.r.forEach(r=>{if(r[1])topics.push('Rev. '+r[0]+': '+r[1])})});
 return [...new Set(topics)].sort((a,b)=>a.localeCompare(b,'pt-BR'));
}
function openCronEditor(){
 const panel=$('cron-editor'),content=$('cron-editor-content'),days=[...S.days].sort((a,b)=>a.d<b.d?-1:1);
 if(!days.length){UI.msg='Não há dias cadastrados no cronograma.';save();render();return}
 const subject=UI.editSubject||catalogSubjects()[0];
 UI.editSubject=subject;
 content.innerHTML=`<div class="editor-head"><div><span class="mut">Aba exclusiva de edição</span><h2>Reestruturar Cronograma</h2></div><button class="ib" type="button" data-a="cron-editor-close" aria-label="Fechar">✕</button></div>
 <div class="editor-section"><label>Dia de destino<select id="edit-destination">${days.map(d=>`<option value="${d.id}">${fm(d.d)} - ${esc(d.m||'Sem matéria')}</option>`).join('')}</select></label><label>Matéria cadastrada<select id="edit-subject">${catalogSubjects().map(m=>`<option ${m==subject?'selected':''}>${esc(m)}</option>`).join('')}</select></label></div>
 <div class="editor-section"><b>Conteúdos anexados</b><p class="mut">Selecione apenas conteúdos já cadastrados no sistema.</p><div class="editor-topic-list" id="edit-topic-list">${catalogTopics(subject).map(topic=>`<label class="editor-topic-option"><input type="checkbox" name="edit-topic" value="${esc(topic)}"><span>${esc(topic)}</span></label>`).join('')}</div></div>
 <div class="editor-actions"><button class="b" type="button" data-a="cron-editor-close">Cancelar</button><button class="b p" type="button" data-a="cron-save">Salvar cronograma</button></div>`;
 panel.classList.add('open');panel.setAttribute('aria-hidden','false');
 $('edit-subject').onchange=e=>{
  UI.editSubject=e.target.value;
  $('edit-topic-list').innerHTML=catalogTopics(UI.editSubject).map(topic=>`<label class="editor-topic-option"><input type="checkbox" name="edit-topic" value="${esc(topic)}"><span>${esc(topic)}</span></label>`).join('');
 };
}
function saveCronEditor(){
 const destination=S.days.find(d=>d.id==$('edit-destination').value);
 if(!destination)return;
 const selected=[...document.querySelectorAll('#cron-editor input[name="edit-topic"]:checked')].map(x=>x.value);
 if(!selected.length){UI.msg='Selecione ao menos um conteúdo cadastrado.';save();return}
 destination.m=$('edit-subject').value;
 selected.forEach(topic=>{
  if(!destination.tp.some(t=>t.t==topic))destination.tp.push({id:uid(),t:topic,d:0});
 });
 sortDays();closeCronEditor();save();render();
}
function closeCronEditor(){const panel=$('cron-editor');panel.classList.remove('open');panel.setAttribute('aria-hidden','true');$('cron-editor-content').innerHTML=''}
function vErr(){const E=S.errs,ms=[...new Set(E.map(e=>e.m))],L=E.filter(e=>(!UI.fm||e.m==UI.fm)&&(!UI.fs||e.s==UI.fs)),ds=[...new Set(S.days.map(d=>d.m).filter(Boolean))];
 return`<h1>Caderno de erros <span class="tag">${cu()}</span></h1><p class="mut">Cada erro vira um ponto de melhoria. O método é simples:</p>
 <div class="steps"><div class="card"><div class="n">1</div><h3>Identifique a causa</h3><p class="mut"><b>Falta de atenção</b>: você sabia e escorregou. <b>Lacuna teórica</b>: faltou conteúdo. <b>Má interpretação</b>: leu errado o comando ou o item.</p></div><div class="card"><div class="n">2</div><h3>Revise com espaçamento</h3><p class="mut">Reveja o erro 1, 7 e 30 dias depois. O app calcula a próxima revisão e conta quantas você já fez.</p></div><div class="card"><div class="n">3</div><h3>Reescreva ativamente</h3><p class="mut">Sem olhar o gabarito, explique com suas palavras e crie uma regra de uma linha para não errar de novo.</p></div></div>
 <h2>Registrar questão errada</h2><div class="card"><div class="form"><label>Matéria<input class="in" list="dl" id="e_m"></label><label>Assunto<input class="in" id="e_a"></label><label>Alternativa marcada<input class="in" id="e_x" placeholder="Ex.: C"></label><label>Gabarito correto<input class="in" id="e_g" placeholder="Ex.: B"></label><label>Motivo do erro<select id="e_r"><option>Falta de atenção</option><option>Lacuna teórica</option><option>Má interpretação</option></select></label><label class="w">Enunciado / resumo da questão<textarea id="e_e"></textarea></label><div class="w"><button class="b p" data-a="aerr">Salvar no caderno</button></div></div><datalist id="dl">${ds.map(m=>`<option value="${esc(m)}">`).join('')}</datalist></div>
 <h2>Seus erros (${L.length})</h2><div class="row" style="margin-bottom:10px"><select data-ch="fm" style="width:auto"><option value="">Todas as matérias</option>${ms.map(m=>`<option ${m==UI.fm?'selected':''}>${esc(m)}</option>`).join('')}</select><select data-ch="fs" style="width:auto"><option value="">Todos os status</option>${['Pendente','Revisando','Dominada'].map(s=>`<option ${s==UI.fs?'selected':''}>${s}</option>`).join('')}</select></div>
 <div class="grid">${L.map(e=>{const nx=e.rv<3?addD(e.c,[1,7,30][e.rv]):null;return`<div class="card"><div class="dh"><h3 style="flex:1">${esc(e.m)} · ${esc(e.a)}</h3><span class="tag ${e.s=='Dominada'?'ok':''}">${e.s}</span></div><p style="margin:0 0 8px">${esc(e.e)}</p><div class="row"><span class="tag bad">Marcada ${esc(e.x)||'—'}</span><span class="tag ok">Gabarito ${esc(e.g)||'—'}</span><span class="tag">${esc(e.r)}</span></div><p class="mut">${nx?'Próxima revisão: '+fm(nx)+(nx<=TODAY?' (vencida)':''):'Revisões concluídas'} · feitas: ${e.rv}/3</p>
 <div class="row"><button class="b p" data-a="ai" data-v="${e.id}">${UI.busy==e.id?'Analisando…':'Explicar erro com o Assistente Virtual'}</button><button class="b" data-a="rev" data-v="${e.id}">Revisei</button><select data-ch="est" data-i="${e.id}" style="width:auto">${['Pendente','Revisando','Dominada'].map(s=>`<option ${s==e.s?'selected':''}>${s}</option>`).join('')}</select><button class="ib" data-a="edel" data-v="${e.id}">🗑</button></div>${e.ai?`<details open><summary>Explicação do Assistente Virtual</summary><div class="ai">${esc(e.ai)}</div></details>`:''}</div>`}).join('')||'<p class="mut">Nenhum erro registrado ainda.</p>'}</div>`}
function vBanca(){const q=UI.bq.toLowerCase(),L=BANCAS.filter(b=>JSON.stringify(b).toLowerCase().includes(q));
 return`<h1>Inteligência de bancas</h1><p class="mut">Panorama geral dos padrões mais comuns de cada banca. Cada edital pode mudar o formato e a regra de correção, então confirme sempre o edital e as provas recentes do órgão.</p><input class="in" data-ch="bq" placeholder="Buscar banca ou assunto…" value="${esc(UI.bq)}" style="margin:8px 0 14px"><div class="grid">${L.map(b=>`<div class="card"><div class="dh"><h3 style="flex:1">${b.n}</h3></div><span class="tag">${b.f}</span><p><b>Perfil de cobrança.</b> ${b.p}</p><p><b>Pegadinhas.</b> ${b.g}</p><p><b>Correção.</b> ${b.c}</p><p><b>Como encarar.</b> ${b.d}</p></div>`).join('')}</div>`}
function vSet(){return`<h1>Dados e privacidade</h1><h2>Backup</h2><div class="card"><p class="mut">Tudo é salvo automaticamente neste navegador. Exporte um arquivo para guardar ou levar para outro aparelho. Ao importar, só são substituídos os perfis que estão no arquivo, então Anna e Eduardo podem trocar seus perfis e comparar na Visão geral.</p><div class="row"><button class="b p" data-a="exp" data-v="all">Exportar tudo (.json)</button><button class="b" data-a="exp" data-v="Anna">Exportar só Anna</button><button class="b" data-a="exp" data-v="Eduardo">Exportar só Eduardo</button><label class="b" style="cursor:pointer">Importar backup<input type="file" accept=".json,application/json" data-ch="imp" style="display:none"></label><button class="b" data-a="wipe">${UI.cf?'Clique de novo para apagar tudo':'Apagar dados de Anna e Eduardo'}</button></div></div>
 <h2>Assistente Virtual</h2><div class="card"><p class="mut">O Assistente Virtual utiliza prioritariamente as informações deste site: cronograma, matérias, materiais, preparo, estatísticas e regras exibidas na página. Quando não houver dados oficiais suficientes, ele informa claramente que a resposta exige complemento externo.</p></div>
 <h2>Política de privacidade e termos de uso</h2><div class="card"><ul style="margin:0;padding-left:18px;display:grid;gap:7px">
 <li><b>Onde ficam os dados.</b> Somente no armazenamento local (localStorage) do seu navegador. Não há conta, servidor do app, cookies, anúncios nem analytics.</li>
 <li><b>Perfis Anna e Eduardo.</b> Os perfis não têm senha: quem abrir este navegador vê os dois. A Visão geral só compara o que está salvo neste navegador; para comparar aparelhos diferentes, troquem backups.</li>
 <li><b>Sem chamadas externas.</b> O app não envia os dados do cronograma ou das observações a provedores externos. O Assistente Virtual consulta primeiro as informações armazenadas nesta página e neste navegador.</li>
 <li><b>Uso do Assistente Virtual.</b> As respostas prioritárias vêm da base oficial do site. Se um complemento externo for necessário, a resposta deve identificá-lo separadamente e indicar que não faz parte das informações oficiais já cadastradas.</li>
 <li><b>Backup.</b> O arquivo JSON contém todo o seu histórico de estudos em texto aberto. Guarde com cuidado.</li>
 <li><b>Dados pessoais.</b> Evite registrar dados de terceiros nas anotações. Você controla tudo e pode apagar a qualquer momento (LGPD: você é o único titular dos dados que digita aqui).</li>
 <li><b>Limites.</b> O Assistente pode errar: confira lei, artigo e jurisprudência na fonte oficial. As informações sobre bancas são gerais. O app não garante aprovação nem substitui orientação profissional.</li></ul></div>`}
function aiRender(){ $('ai').className=UI.open?'open':''; const fab=document.querySelector('.fab'); if(fab)fab.style.display=UI.open?'none':''; $('msgs').innerHTML=(S.chat.length?S.chat:[{r:'a',t:'Olá! Sou o Assistente Virtual do Foco. Posso explicar o cronograma, as matérias, os materiais, as estatísticas e os recursos disponíveis no próprio site. '}]).map(m=>`<div class="msg ${m.r}">${esc(m.t)}</div>`).join('');$('msgs').scrollTop=1e9}
async function llm(){return null}
const SYS_T='Você é o Assistente Virtual do projeto Foco, uma tutora de concursos públicos. Responda em português do Brasil de forma objetiva e acolhedora. Priorize estritamente as informações oficiais desta página. Não invente leis, artigos, datas, valores ou resultados. Se precisar de informação externa, separe claramente "Informação oficial do site" de "Complemento externo".';
async function tutor(id){const e=S.errs.find(x=>x.id==id);UI.busy=id;render();
 const r=await llm(SYS_T,`Matéria: ${e.m}\nAssunto: ${e.a}\nQuestão: ${e.e}\nAlternativa marcada: ${e.x}\nGabarito: ${e.g}\nMotivo que o aluno apontou: ${e.r}`);
 const dica={'Falta de atenção':'Sublinhe o comando e as palavras que mudam o sentido (sempre, nunca, exceto, incorreta) antes de olhar as alternativas.','Lacuna teórica':'Releia o tópico na lei ou na aula e faça 5 questões novas do mesmo assunto ainda hoje.','Má interpretação':'Reescreva o enunciado com suas palavras e só depois compare com cada alternativa.'}[e.r]||'';
 e.ai=r||`Informação oficial do site:\n\n1) Você marcou ${e.x||'—'}; o gabarito é ${e.g||'—'}. Diga em uma frase por que a marcada não se sustenta.\n2) Causa apontada: ${e.r}. ${dica}\n3) Resumo para fixar: "Em ${e.a}, a regra é ____. Eu errei porque ____."\n4) O cronograma prevê revisão deste erro em 1, 7 e 30 dias.\n\nComplemento externo necessário: para confirmar lei, artigo ou jurisprudência, consulte a fonte oficial indicada pela banca ou pelo órgão da prova.`;
 UI.busy=false;save();render()}
const wdays=['domingo','segunda','terça','quarta','quinta','sexta','sábado'];
function parseD(t){t=t.toLowerCase();if(/hoje/.test(t))return TODAY;if(/amanh/.test(t))return addD(TODAY,1);const m=t.match(/(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?/);if(m){const y=m[3]?(m[3].length==2?'20'+m[3]:m[3]):TODAY.slice(0,4);return y+'-'+pad(+m[2])+'-'+pad(+m[1])}for(let i=0;i<7;i++)if(t.includes(wdays[i])||(i==2&&t.includes('terca'))||(i==6&&t.includes('sabado'))){let d=pd(TODAY);do d.setDate(d.getDate()+1);while(d.getDay()!=i);return iso(d)}return null}
function localCmd(t){const l=t.toLowerCase();let m;
 if(/(reorganiz|redistribu|reajust)/.test(l)&&/meta/.test(l))return{reply:'Feito.',ops:[{op:'reorganize_week',date:TODAY}]};
 if(/\b(adi[ae]|adiar|transfir|mov[ae]|passe)/.test(l)){const p=l.split(/\bpara\b/);const f=parseD(p[0])||TODAY,to=(p[1]&&parseD(p[1]))||addD(f,1);return{reply:'Combinado.',ops:[{op:'move_topics',from:f,to,only_pending:true}]}}
 if(/\b(exclu|remov|apag|delet)/.test(l)){const d=parseD(l);if(d)return{reply:'Ok.',ops:[{op:'delete_day',date:d}]}}
 if(/\b(aument|diminu|reduz)/.test(l)&&/(carga|meta|hora|revis)/.test(l)){const d=parseD(l);if(d)return{reply:'Feito.',ops:[{op:'set_goal',date:d,delta:/diminu|reduz/.test(l)?-.5:.5}].concat(/revis/.test(l)?[{op:'add_topic',date:d,t:'Revisão extra: refazer erros do caderno'}]:[])}}
 if((m=l.match(/\b(?:adicion\w+|inclu\w+|acrescent\w+|colo\w+)\s+(.+?)(?:\s+(?:no dia|em|na|no|para)\s+.*)?$/))){const d=parseD(l);if(d){const mat=t.slice(l.indexOf(m[1]),l.indexOf(m[1])+m[1].length).replace(/^\w/,c=>c.toUpperCase());return{reply:'Pronto.',ops:[{op:'add_day',date:d,m:mat,topics:['Estudo: '+mat]}]}}}
 return{reply:'Não encontrei uma ação correspondente entre as informações oficiais do site. Tente pedir detalhes do cronograma, matérias, materiais, bancas ou estatísticas.',ops:[]}}
function newDay(d,m,g){const x={id:uid(),d,m:m||'',g:g||gh(Math.max(1,weekOf(d))),min:0,q:0,a:0,tp:[]};S.days.push(x);return x}
function apply(ops){const L=[];(ops||[]).forEach(o=>{const a=dayBy(o.from||o.date);
 if(o.op=='move_topics'){if(!a){L.push('Não há dia em '+fm(o.from));return}const b=dayBy(o.to)||newDay(o.to,a.m,a.g),mv=a.tp.filter(t=>!(o.only_pending!==false&&t.d));a.tp=a.tp.filter(t=>!mv.includes(t));b.tp.push(...mv);L.push(`Movi ${mv.length} tópico(s) de ${fm(o.from)} para ${fm(o.to)}.`)}
 else if(o.op=='add_day'){const b=a||newDay(o.date,o.m,o.goal);if(a&&o.m&&!a.m)a.m=o.m;(o.topics||[]).forEach(t=>b.tp.push({id:uid(),t,d:0}));L.push((a?'Atualizei':'Criei')+' o dia '+fm(o.date)+'.')}
 else if(o.op=='add_topic'){if(!a){L.push('Não há dia em '+fm(o.date));return}a.tp.push({id:uid(),t:o.t,d:0});L.push('Adicionei "'+o.t+'" em '+fm(o.date)+'.')}
 else if(o.op=='set_goal'){if(!a){L.push('Não há dia em '+fm(o.date));return}a.g=Math.max(0,o.h!=null?+o.h:a.g+(+o.delta||0));L.push('Meta de '+fm(o.date)+': '+a.g+'h.')}
 else if(o.op=='rename_subject'){if(a){a.m=o.m;L.push('Matéria de '+fm(o.date)+': '+o.m+'.')}}
 else if(o.op=='reorganize_week'){const w=weekOf(o.date),td=dayBy(o.date),past=S.days.filter(x=>weekOf(x.d)==w&&x.d<o.date);let n=0;S.days.filter(x=>weekOf(x.d)==w).forEach(x=>x.g=gh(w));if(td)past.forEach(x=>{const p=x.tp.filter(t=>!t.d);x.tp=x.tp.filter(t=>t.d);td.tp.push(...p);n+=p.length});L.push('Metas da semana '+w+' ajustadas para '+gh(w)+'h/dia'+(td?'; movi '+n+' tópico(s) pendente(s) de dias anteriores para '+fm(o.date)+'.':'.'))}
 else if(o.op=='delete_day'){if(!a){L.push('Não há dia em '+fm(o.date));return}S.days=S.days.filter(x=>x!==a);L.push('Excluí o dia '+fm(o.date)+'.')}});
 sortDays();save();return L}
function targets(text){const l=text.toLowerCase(),a=/\banna\b/.test(l),e=/\beduardo\b/.test(l);if((a&&e)||/\bambos\b|\bos dois\b/.test(l))return['Anna','Eduardo'];if(a)return['Anna'];if(e)return['Eduardo'];return UI.user=='both'?['Anna','Eduardo']:[UI.user]}
function siteKnowledge(name){
 const data=DB.u[name];
 const today=data.days.find(d=>d.d==TODAY);
 const subjectList=[...new Set(data.days.map(d=>d.m).filter(Boolean))];
 const prepCount=PREPS.filter((_,i)=>data.prep.chk['d'+i]).length+data.prep.cust.filter(c=>c.d).length;
 const visibleText=$('app')?$('app').innerText.slice(0,5000):'';
 return [
  `Informações oficiais do site para ${name}:`,
  `O início oficial do cronograma é 09/12/2026. A preparação exibida é de 08/12/2026.`,
  `A preparação possui ${PREPS.length} itens cadastrados, além dos itens personalizados. Itens concluídos: ${prepCount}.`,
  today?`Hoje: ${today.m||'Sem matéria'}; ${today.tp.filter(t=>t.d).length} de ${today.tp.length} tópicos concluídos.`:'Hoje: não há estudo cadastrado.',
  `Matérias cadastradas no cronograma: ${subjectList.join(', ')||'nenhuma'}.`,
  `O histórico contém ${data.days.length} dias, ${data.errs.length} erros registrados e ${data.days.reduce((n,d)=>n+d.tp.filter(t=>t.d).length,0)} tópicos concluídos.`,
  `Bancas descritas no site: ${BANCAS.map(b=>b.n).join(', ')}.`,
  `O site possui cronograma, materiais, videoaulas, caderno de erros, estatísticas, editor separado e cronômetro por matéria.`,
  `Os dados são armazenados apenas no localStorage deste navegador e podem ser exportados na área Dados e privacidade.`,
  `Conteúdo atualmente exibido na página:\n${visibleText}`
 ].join('\n');
}
function answerFromSite(text,name){
 const l=text.toLowerCase();
 if(/banca|bancas|cebraspe|fgv|fcc|vunesp|quadrix|iades|aocp/.test(l)){
  const hit=BANCAS.find(b=>l.includes(b.n.toLowerCase())||l.includes(b.n.split(' ')[0].toLowerCase()));
  if(hit)return `Informação oficial do site:\n${hit.n}: ${hit.f}. Perfil de cobrança: ${hit.p} Pegadinhas: ${hit.g}`;
  return `Informação oficial do site:\nBancas descritas: ${BANCAS.map(b=>b.n).join(', ')}. Os detalhes de formato, cobrança e correção estão na aba Bancas.`;
 }
 if(/cronograma|materia|matéria|conteudo|conteúdo|hoje|estat/.test(l)){
  return siteKnowledge(name);
 }
 if(/prepar|checklist|ambiente|meta líquida|diagnóstico|edital/.test(l)){
  return `Informação oficial do site:\n${PREPS.map((p,i)=>`${i+1}. ${p[0]}: ${p[1]}`).join('\n')}`;
 }
 if(/material|pdf|video|vídeo|aula|apostila/.test(l)){
  return `Informação oficial do site:\nA aba Materiais reúne aulas e PDFs relacionados aos conteúdos do cronograma. Os links de videoaulas podem ser abertos diretamente e os materiais externos são mostrados na área de cada aula.`;
 }
 if(/privacidade|dados|backup|localstorage|export/.test(l)){
  return `Informação oficial do site:\nOs dados ficam no localStorage deste navegador. Não há servidor próprio desta aplicação. Na área Dados e privacidade é possível exportar ou importar backups e apagar os dados.`;
 }
 if(/tempo|cronômetro|cronometro|hora líquida|horas/.test(l)){
  return `Informação oficial do site:\nO cronômetro por matéria registra tempo líquido no tópico ativo e também atualiza os minutos líquidos do cronograma e das estatísticas.`;
 }
 return null;
}
async function ask(text){S.chat.push({r:'u',t:text});aiRender();const T=targets(text),out=[];
 for(const n of T){
  const ctx=withU(n,()=>S.days.filter(d=>Math.abs(diff(TODAY,d.d))<=21).map(d=>`${d.d} ${DW[pd(d.d).getDay()]} | ${d.m} | meta ${d.g}h | ${d.tp.map(t=>(t.d?'[x] ':'[ ] ')+t.t).join('; ')}`).join('\n'));
  const sys=`Você é o Assistente Virtual do projeto Foco, gestor do cronograma de estudos de ${n}. Base oficial: ${ctx}. Responda somente com base no site e identifique claramente complementos externos.`;
  let cmd=null,r=await llm(sys,text);
  if(r){try{const j=JSON.parse(r.slice(r.indexOf('{'),r.lastIndexOf('}')+1));if(j&&Array.isArray(j.ops))cmd=j}catch(e){}}
  if(!cmd){
   const official=answerFromSite(text,n);
   cmd=official?{reply:official,ops:[]}:{reply:`Informação oficial do site: não encontrei dados suficientes para responder com segurança.\n\nComplemento externo necessário: esta dúvida não está explícita no conteúdo cadastrado aqui. Consulte uma fonte oficial atualizada e confirme o assunto antes de usá-lo em seus estudos.`,ops:[]};
  }
  const L=withU(n,()=>[]);
  out.push((T.length>1?'['+n+'] ':'')+[cmd.reply].concat(L).filter(Boolean).join('\n'))}
 S.chat.push({r:'a',t:out.join('\n\n')});save();aiRender();render()}
function dlf(name,text,mime){if(DLX){DLX.save({filename:name,data:new Blob([text],{type:mime})}).catch(()=>{});return}const u=URL.createObjectURL(new Blob([text],{type:mime})),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1e3)}
function act(a,v,el){const D=el.dataset,d=S.days.find(x=>x.id==D.i);
 if(a=='tab'){UI.tab=v;UI.msg='';if(v!='conteudo'){UI.activeTopicId='';UI.activeDayId='';const url=new URL(location.href);url.searchParams.delete('materia');url.searchParams.delete('tab');history.replaceState(null,'',url.pathname+url.search)}}
 else if(a=='open-content'){openContent(D.day,D.topic);return}
 else if(a=='save-observations'){
  const found=allTopicLocation(UI.activeDayId,UI.activeTopicId),input=$('study-observations');
  if(found&&input){found.topic.observacoes=input.value.trim();UI.feedback='Observações salvas.';save();render()}
  return
 }
 else if(a=='complete-topic'){
  const found=allTopicLocation(UI.activeDayId,UI.activeTopicId),input=$('study-observations');
  if(found){found.topic.d=1;if(input)found.topic.observacoes=input.value.trim();commitTopicTimer(true);UI.feedback='Matéria do dia concluída com sucesso.';save();render()}
  return
 }
 else if(a=='user'){UI.user=v;if(v=='both')UI.tab='ov';else if(UI.tab=='ov')UI.tab=TODAY>PREPD?'cron':'prep'}
 else if(a=='wk')UI.wk=+v;
 else if(a=='padd'){const t=$('pnew').value.trim();if(t)S.prep.cust.push({id:uid(),t,d:0})}
 else if(a=='prm')S.prep.cust=S.prep.cust.filter(c=>c.id!=v);
 else if(a=='aday'){const dt=$('nd').value,m=$('nm').value.trim();if(!dt)return;if(dayBy(dt)){UI.msg='Já existe um dia em '+fm(dt)+'.'}else{newDay(dt,m);sortDays();UI.msg='';UI.wk=weekOf(dt)}}
 else if(a=='ddel')S.days=S.days.filter(x=>x!==d);
 else if(a=='dmv'){const n=addD(d.d,+v),o=dayBy(n);if(o)o.d=d.d;d.d=n;sortDays();UI.wk=weekOf(d.d)}
 else if(a=='tdel')d.tp=d.tp.filter(t=>t.id!=D.t);
 else if(a=='tmv'){const i=d.tp.findIndex(t=>t.id==D.t),j=i+ +v;if(j>=0&&j<d.tp.length){[d.tp[i],d.tp[j]]=[d.tp[j],d.tp[i]]}}
 else if(a=='aerr'){const g=i=>$(i).value.trim();if(!g('e_m')||!g('e_e')){UI.msg='Preencha ao menos matéria e enunciado.';render();return}S.errs.unshift({id:uid(),m:g('e_m'),a:g('e_a')||'—',e:g('e_e'),x:g('e_x'),g:g('e_g'),r:$('e_r').value,s:'Pendente',rv:0,c:TODAY,ai:''});UI.msg=''}
 else if(a=='ai'){tutor(v);return}
 else if(a=='rev'){const e=S.errs.find(x=>x.id==v);if(e.rv<3)e.rv++;e.s=e.rv>=3?'Dominada':'Revisando'}
 else if(a=='edel')S.errs=S.errs.filter(x=>x.id!=v);
 else if(a=='exp'){const u=v=='all'?DB.u:{[v]:DB.u[v]};dlf('foco-estudos-'+(v=='all'?'completo':v.toLowerCase())+'.json',JSON.stringify({v:2,u},null,1),'application/json');return}
 else if(a=='wipe'){if(UI.cf){DB=fresh();UI.cf=false}else{UI.cf=true;render();return}}
 else if(a=='ai-open'){UI.open=!UI.open;aiRender();return}
 else if(a=='chip'){ask(v);return}
 else if(a=='cron-editor-open'){openCronEditor();return}
 else if(a=='cron-editor-close'){closeCronEditor();return}
 else if(a=='cron-save'){saveCronEditor();return}
 else if(a=='timer-start'){startTimer();return}
 else if(a=='timer-pause'){pauseTimer();return}
 else if(a=='timer-reset'){resetTimer();return}
 else if(a=='topic-timer-start'){startTopicTimer();return}
 else if(a=='topic-timer-pause'){pauseTopicTimer();return}
 else if(a=='topic-timer-reset'){commitTopicTimer(true);return}
 UI.cf=false;save();render()}
function ch(t){const D=t.dataset,k=D.ch,d=S.days.find(x=>x.id==D.i),tp=d&&d.tp.find(x=>x.id==D.t);
 if(k=='pk'){S.prep.chk[D.k]=t.checked;const c=S.prep.cust.find(x=>x.id==D.k);if(c)c.d=t.checked}
 else if(k=='pm')S.prep.meta=+t.value||0;else if(k=='pa')S.prep.da=+t.value||0;else if(k=='pq')S.prep.dq=+t.value||0;
 else if(k=='dd'){if(!t.value)return;const o=dayBy(t.value);if(o&&o!==d)o.d=d.d;d.d=t.value;sortDays();UI.wk=weekOf(d.d)}
 else if(k=='dm')d.m=t.value;else if(k=='tk')tp.d=t.checked?1:0;else if(k=='tt')tp.t=t.value;
 else if(k=='tadd'){if(t.value.trim())d.tp.push({id:uid(),t:t.value.trim(),d:0})}
 else if(k=='dg')d.g=Math.max(0,+t.value||0);else if(k=='dmin')d.min=Math.max(0,+t.value||0);else if(k=='dq')d.q=Math.max(0,+t.value||0);
 else if(k=='da')d.a=Math.max(0,+t.value||0);
 else if(k=='est'){S.errs.find(x=>x.id==D.i).s=t.value}
 else if(k=='fm'){UI.fm=t.value;render();return}else if(k=='fs'){UI.fs=t.value;render();return}else if(k=='bq'){UI.bq=t.value;render();return}
 else if(k=='imp'){const f=t.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const o=JSON.parse(r.result);if(!o||!o.u)throw 0;Object.keys(o.u).forEach(n=>{if(DB.u[n])DB.u[n]=Object.assign(ufresh(),o.u[n])});save();UI.msg='Backup importado: '+Object.keys(o.u).join(', ')+'.'}catch(e){UI.msg='Arquivo de backup inválido.'}render();aiRender()};r.readAsText(f);return}
 save();render()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a,b.dataset.v,b)});
document.addEventListener('change',e=>{if(e.target.dataset&&e.target.dataset.ch)ch(e.target)});
$('ai').addEventListener('keydown',e=>{if(e.key=='Enter'&&!e.shiftKey&&e.target.id=='aiin'){e.preventDefault();const v=e.target.value.trim();if(v){e.target.value='';ask(v)}}});
$('aisend').onclick=()=>{const i=$('aiin'),v=i.value.trim();if(v){i.value='';ask(v)}};
document.addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target.dataset&&e.target.dataset.ch=='tadd'){e.preventDefault();ch(e.target);setTimeout(()=>{const x=document.querySelector('[data-ch=tadd][data-i="'+e.target.dataset.i+'"]');x&&x.focus()})}});
document.addEventListener('keydown',e=>{
 if(e.key=='Escape'){
  closeCronEditor();
  if(UI.open){UI.open=false;aiRender()}
 }
});
function loadTimer(){
 try{const x=JSON.parse(localStorage.getItem(TIMER_KEY));return x&&typeof x.elapsed=='number'&&typeof x.startedAt=='number'?x:{elapsed:0,startedAt:null}}catch(e){return{elapsed:0,startedAt:null}}
}
let timerState=loadTimer();
function timerSeconds(){
 return Math.floor(timerState.elapsed+(timerState.startedAt?Math.max(0,Date.now()-timerState.startedAt)/1000:0));
}
function timerDisplay(){
 const total=timerSeconds(),h=Math.floor(total/3600),m=Math.floor(total%3600/60),s=total%60;
 return [h,m,s].map(n=>String(n).padStart(2,'0')).join(':');
}
function paintTimer(){const display=$('timer-display');if(display)display.textContent=timerDisplay()}
function saveTimer(){try{localStorage.setItem(TIMER_KEY,JSON.stringify(timerState))}catch(e){}}
function startTimer(){if(!timerState.startedAt){timerState.startedAt=Date.now();saveTimer();paintTimer()}}
function pauseTimer(){if(timerState.startedAt){timerState.elapsed=timerSeconds();timerState.startedAt=null;saveTimer();paintTimer()}}
function resetTimer(){timerState={elapsed:0,startedAt:null};saveTimer();paintTimer()}
setInterval(paintTimer,1000);paintTimer();
function topicTimerKey(topicId){return `foco_topic_timer_${topicId}`}
function loadTopicTimer(topicId){
 try{const x=JSON.parse(localStorage.getItem(topicTimerKey(topicId)));return x&&typeof x.elapsed=='number'?{elapsed:x.elapsed,startedAt:x.startedAt||null}:{elapsed:0,startedAt:null}}catch(e){return{elapsed:0,startedAt:null}}
}
function topicTimerSeconds(topicId){const state=loadTopicTimer(topicId);return Math.floor(state.elapsed+(state.startedAt?Math.max(0,Date.now()-state.startedAt)/1000:0))}
function paintTopicTimer(){
 const display=$('topic-timer-display');
 if(!display||!UI.activeTopicId)return;
 const total=topicTimerSeconds(UI.activeTopicId),h=Math.floor(total/3600),m=Math.floor(total%3600/60),s=total%60;
 display.textContent=[h,m,s].map(n=>String(n).padStart(2,'0')).join(':');
}
function startTopicTimer(){
 if(!UI.activeTopicId)return;
 const state=loadTopicTimer(UI.activeTopicId);
 if(!state.startedAt){state.startedAt=Date.now();localStorage.setItem(topicTimerKey(UI.activeTopicId),JSON.stringify(state));paintTopicTimer()}
}
function commitTopicTimer(reset){
 if(!UI.activeTopicId)return;
 const found=allTopicLocation(UI.activeDayId,UI.activeTopicId),state=loadTopicTimer(UI.activeTopicId);
 const seconds=topicTimerSeconds(UI.activeTopicId);
 if(found&&seconds>0){
  found.topic.tempoEstudado=(Number(found.topic.tempoEstudado)||0)+seconds;
  found.day.min=(Number(found.day.min)||0)+Math.floor(seconds/60);
  save();
  const saved=$('topic-time-saved');
  if(saved)saved.textContent='Tempo desta matéria: '+formatMinutes(found.topic.tempoEstudado);
 }
 const next={elapsed:0,startedAt:reset?null:(state.startedAt?state.startedAt:null)};
 if(reset||state.startedAt)next.startedAt=null;
 localStorage.setItem(topicTimerKey(UI.activeTopicId),JSON.stringify(next));
 paintTopicTimer();
 if(reset){UI.feedback='Tempo líquido salvo e cronômetro zerado.';if(UI.tab=='conteudo')render()}
}
function pauseTopicTimer(){commitTopicTimer(false);UI.feedback='Cronômetro pausado e tempo registrado.';save();render()}
setInterval(paintTopicTimer,1000);paintTopicTimer();
window.addEventListener('popstate',()=>{if(document.body.classList.contains('authenticated')){initialDeepLink();render()}});
function initAuth(){
 const session=typeof sessionStorage!='undefined'?sessionStorage.getItem('foco_access_user'):null;
 if(session=='Anna'||session=='Eduardo'){
  document.body.classList.add('authenticated');
  UI.user=session;
  $('login').remove();
  initialDeepLink();
  render();aiRender();
  return;
 }
 const form=$('login-form');
 form.addEventListener('submit',async e=>{
  e.preventDefault();
  const user=$('login-user').value;
  const password=$('login-password').value;
  const buffer=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(password));
  const hash=Array.from(new Uint8Array(buffer),b=>b.toString(16).padStart(2,'0')).join('');
  const hashes={Anna:'162bf63d4662b38607d532bf1653bd5eadf849036b12723b673755c4eb1bd878',Eduardo:'ca44d2f3895c7810419243bcb468e41a561cd5cbfc223a1ecec46af7d17035fa'};
  if(hash!==hashes[user]){
   $('login-error').textContent='Usuário ou senha incorretos.';
   $('login-password').value='';
   $('login-password').focus();
   return;
  }
  sessionStorage.setItem('foco_access_user',user);
  document.body.classList.add('authenticated');
  $('login').remove();
  UI.user=user;
  initialDeepLink();
  render();aiRender();
 });
}
initAuth();