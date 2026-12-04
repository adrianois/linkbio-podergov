var D=[
["O Papel do Vereador e Suas Atividades","Do gabinete à rua: como transformar demandas em ações.","CPI Municipal","Desvendando o instrumento de fiscalização e controle do poder público local.","Desvendando a Procuradoria Legislativa Municipal","A guardiã da legalidade no Poder Legislativo local.","Presidente Legislativo, e agora?","Guia prático para quem assume a presidência da Câmara."],
["O Secretário Municipal na Prática","Guia definitivo para uma gestão pública de impacto e resultados.","Os Papéis Escondidos da Gestão Pública","Fundamentos legais e práticos dos papéis de gestor, fiscal, riscos e almoxarife.","Atendimento Cidadão 4.0","IA e ITIL: a sinergia para uma gestão pública inteligente."],
["LGPD e o Setor Público","Transparência, acesso à informação e os limites do tratamento de dados governamentais.","Controle Interno na Prática","Guia para implantação e gestão em órgãos públicos.","Precatórios","Gestão, legislação e fluxo de pagamento."],
["Plano Anual de Contratações Descomplicado","Manual para dominar o PAC na Lei 14.133/2021.","Pregão Eletrônico","Prática e segurança na Nova Lei de Licitações."]];
var L={"O Papel do Vereador e Suas Atividades":"https://pay.kiwify.com.br/Ma8ebXV","CPI Municipal":"https://pay.kiwify.com.br/GhbjEBP","Desvendando a Procuradoria Legislativa Municipal":"https://pay.kiwify.com.br/nxjP0O4","Presidente Legislativo, e agora?":"https://pay.kiwify.com.br/ghuTEVV","O Secretário Municipal na Prática":"https://pay.kiwify.com.br/zzRy4SZ","Os Papéis Escondidos da Gestão Pública":"https://pay.kiwify.com.br/lje2o9r","Atendimento Cidadão 4.0":"https://pay.kiwify.com.br/HU2btgD","LGPD e o Setor Público":"https://pay.kiwify.com.br/7sb1YvS","Controle Interno na Prática":"https://pay.kiwify.com.br/5PC9Smy","Precatórios":"https://app.monetizze.com.br/checkout/DQT360487","Plano Anual de Contratações Descomplicado":"https://pay.kiwify.com.br/YnTl6Hb","Pregão Eletrônico":"https://pay.kiwify.com.br/zAhX7ue"};
var grid=document.getElementById('grid');
function show(g){grid.innerHTML='';var a=D[g];for(var i=0;i<a.length;i+=2){var el=document.createElement('article');el.className='book';el.dataset.g=g;
var t=document.createElement('div');t.className='thumb';t.textContent=a[i];
var b=document.createElement('div');b.className='body';var p=document.createElement('p');p.textContent=a[i+1];
var l=document.createElement('a');l.className='btn';l.href=L[a[i]]||'#';l.target='_blank';l.rel='noopener';l.textContent='Comprar';
b.appendChild(p);b.appendChild(l);el.appendChild(t);el.appendChild(b);grid.appendChild(el);}}
document.querySelectorAll('.tab').forEach(function(t){t.addEventListener('click',function(){
document.querySelectorAll('.tab').forEach(function(x){x.setAttribute('aria-selected','false')});
t.setAttribute('aria-selected','true');show(+t.dataset.g);});});
show(0);
