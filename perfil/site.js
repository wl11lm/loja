const projects=[
['TCC · UFC Quixadá','Navegação no guidão','Como acompanhar uma rota sem tirar o celular do bolso? Desenvolvi um dispositivo para ciclistas e motociclistas que mostra a próxima manobra, a distância, a rua e a previsão de chegada numa tela de papel eletrônico de 1,54 polegada.','O aplicativo Android lê as notificações do Google Maps e envia os dados por Bluetooth Low Energy a um nRF52840 com Zephyr. Nos 20 testes, o fluxo completo funcionou. A atualização parcial levou cerca de 750 ms, contra 1,9 s na atualização completa.'],
['Finalista · ESC–SBESC 2024','Água no semiárido','No semiárido, muitas famílias armazenam água em cisternas. Como acompanhar a qualidade dessa água à distância? Nosso protótipo mede pH, turbidez e sólidos dissolvidos.','Usamos um ESP32 e comunicação LoRa para transmitir as leituras. O sistema também aciona aeradores automaticamente para dificultar a reprodução de mosquitos. O projeto foi finalista da Embedded Systems Competition e deu origem a um artigo no SEMISH.'],
['IoT · Pesquisa','Sensores no campus','Participei do desenvolvimento de uma rede de sensores sem fio na UFC em Quixadá. A ideia era entender as condições ambientais do campus e investigar oportunidades de reduzir o consumo de energia.','Nos Encontros Universitários de 2025, apresentei o trabalho sobre arquitetura IoT com planejamento automatizado para eficiência energética.'],
['Extensão · Educação','Letramento digital','Na graduação, liderei uma iniciativa de letramento digital. Uma das perguntas que levei para a pesquisa foi como professores da rede pública de Quixadá usam inteligência artificial e orientam seus alunos.','O trabalho sobre letramento em IA está na seleção de publicações deste site.'],
['Sistemas embarcados · Saúde','Monitor de sinais vitais','Em um protótipo com a BitDogLab, trabalhei na integração de sensores para registrar sinais como frequência cardíaca, saturação de oxigênio e respiração.','A tela OLED mostra os sinais e o traçado do ECG. A matriz de LEDs acompanha o ritmo dos batimentos, e os botões dão acesso aos dados de engenharia e ao controle de som.']
]
const q=s=>document.querySelector(s),dlg=q('dialog'),more=q('.more'),nav=q('nav')
const papers=[["10.5753/wie.2026.28251", "Conectando Teoria e Prática: Uma Abordagem Experimental para o Ensino de Autômatos Finitos Determinísticos com Arduino"], ["10.5753/semish.2026.23839", "Protótipo de tecnologia assistiva para detecção de movimento e força dos dedos para reabilitação pós-acidente vascular cerebral (AVC)"], ["10.5753/wei.2026.22504", "Letramento Digital com Inteligência Artificial para Professores do Ensino Médio: Diagnóstico de Percepções e Proposta Formativa em Escolas Públicas"], ["10.5753/semish.2025.9243", "Sistema em Tempo Real de Monitoramento da Qualidade de Água e Prevenção de Mosquitos"], ["10.5753/eniac.2025.14421", "Optimizing Energy Savings on University Campus Using IoT and Automated Planning"], ["10.5753/wie.2025.13325", "Integração do Ensino de Programação no Currículo Escolar: Contribuições e Desafios do Projeto de Extensão Programação nas Escolas"], ["10.5753/wie.2024.242418", "PET-Recebe: Apresentando um Campus Universitário Temático na Área de Tecnologia da Informação para Estudantes de Escolas Públicas do Interior do Ceará"], ["10.5753/wie.2023.235249", "Arduino como ferramenta para ensino de programação em sistemas embarcados: Um relato de experiência"]]
const play=q('.play'),icons=['🌊','💻','🏝️','🧠','🚴‍♂️','🏋️‍♂️'],slots=[[18,16,-16],[9,47,-13],[19,77,9],[81,16,14],[91,47,10],[81,77,-12]]

let order=[0,1,2,3,4,5]
function place(el,i){
 const [x,y,r]=(innerWidth<=700?[[23,17,-15],[10,43,-10],[10,79,9],[77,17,12],[90,43,9],[90,79,-12]]:slots)[order[i]]
 el.style.left=x+'%';el.style.top=y+'%';el.style.setProperty('--r',r+'deg')
}
icons.forEach((emoji,i)=>{
 const el=document.createElement('div');el.innerHTML='<i>'+emoji+'</i>';el.className='float';place(el,i);play.append(el)
 el.style.setProperty('--delay',-i*.87+'s')
 el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);el.classList.add('drag')}
 el.onpointermove=e=>{if(!el.hasPointerCapture(e.pointerId))return
 const b=play.getBoundingClientRect(),pad=el.clientWidth/2
 el.style.left=Math.max(pad,Math.min(b.width-pad,e.clientX-b.left))+'px'
 el.style.top=Math.max(pad,Math.min(b.height-pad,e.clientY-b.top))+'px'}
 el.onlostpointercapture=()=>el.classList.remove('drag')
})
function reset(){[...play.children].forEach(place)}
window.addEventListener('resize',reset)
q('#shuffle').onclick=()=>{
 order.push(order.shift());reset()
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)q('#shuffle').animate([{transform:'rotate(0)'},{transform:'rotate(360deg)'}],{duration:450})
 document.getElementById('inicio').scrollIntoView()
}
projects.forEach(([tag,title,...content],i)=>{
 const btn=document.createElement('button')
 btn.className='tile';btn.hidden=i>2
 btn.innerHTML='<div class="art"><i>'+['🚲','💧','📡','📚','🫀'][i]+'</i></div><small>'+tag+'</small><h3>'+title+'</h3>'
 btn.onclick=()=>{q('article').innerHTML='<small>'+tag+'</small><h2 id="titulo">'+title+'</h2>'+content.map(p=>'<p>'+p+'</p>').join('');dlg.showModal()}
 q('#cards').append(btn)
})
function filter(){
 q('#papers').replaceChildren()
 papers.forEach(([doi,title])=>{
 const [event,year]=doi.split('/')[1].split('.')
 if(q('select').value && year!==q('select').value)return
 const a=document.createElement('a');a.href='https://doi.org/'+doi
 a.innerHTML='<small>'+event.toUpperCase()+' · '+year+'</small><b>'+title+'</b><u>DOI</u>'
 q('#papers').append(a)
 })
}
q('select').onchange=filter;filter()
q('.close').onclick=()=>dlg.close()
dlg.onclick=e=>{if(e.target===dlg)dlg.close()}
more.onclick=()=>{let show=more.getAttribute('aria-expanded')==='false';more.setAttribute('aria-expanded',show);more.innerHTML=show?'Ver menos −':'Ver todos ＋';document.querySelectorAll('.tile:nth-child(n+4)').forEach(el=>el.hidden=!show)}
const menu=q('#menu')
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open);menu.textContent=open?'×':'☰'}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
nav.onclick=()=>toggle(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
const theme=q('#theme'),moon=theme.innerHTML
function paint(dark){document.documentElement.classList.toggle('dark',dark);theme.innerHTML=dark?'☀':moon;theme.setAttribute('aria-pressed',dark)}
paint(localStorage.tema==='escuro')
theme.onclick=()=>{let dark=!document.documentElement.classList.contains('dark');paint(dark);localStorage.tema=dark?'escuro':'claro'}
function active(){let id='inicio';document.querySelectorAll('section').forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.35)id=s.id});if(innerHeight+scrollY>=document.body.offsetHeight-2)id='contato';nav.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.hash==='#'+id))}
addEventListener('scroll',active);active()
posts.forEach(([year,icon,title,body,doi])=>{
 const d=document.createElement('details')
 d.innerHTML='<summary><small>'+year+'</small>　'+icon+' '+title+'</summary><p>'+body+'</p>'+(doi?'<a href="https://doi.org/'+doi+'">Ler artigo</a>':'')
 q('#posts').append(d)
})
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
const faq=[
['Projetos',/^projetos?$/,'Aqui estão alguns projetos de sistemas embarcados, IoT e educação.','#projetos'],
['Artigos',/quant.*(artigo|publica)|^publicacoes$|^artigos?$/,'Há '+papers.length+' artigos na lista. Dá para filtrar por ano e abrir cada publicação pelo DOI.','#publicacoes'],
['PET TI',/\bpet\b|letramento digital/,'Sou bolsista do PET TI da UFC Quixadá há quatro anos. Participei do grupo de estudos em IoT e coordenei as atividades de letramento digital.','#sobre'],
['Mestrado',/mestrado|unicamp|feec|xai|viva bem/,'Fui aprovado no mestrado da FEEC da Unicamp. Vou estudar IA explicável no Viva Bem, projeto da Unicamp em parceria com a Samsung e a FAPESP.','#sobre'],
['Agendar reunião',/agenda|contato|reuniao|horario|disponibil|marcar/,'Escolha um horário livre e confirme a reunião no Google Agenda.',q('#booking a').href],
['Cidade',/idade|quantos anos|onde mora|onde ele mora|onde voce mora|cidade|reside|origem|nasceu|de onde|natural de|quixeramobim/,'Tenho 22 anos e moro em Quixeramobim, no Sertão Central do Ceará.','#sobre'],
['TCC',/tcc|guidao|navegacao|zephyr/,'No TCC, desenvolvi um navegador para o guidão de bicicletas e motos, com uma tela de papel eletrônico conectada ao celular.','#projetos'],
['Esportes',/esporte|hobb|beach|bike|mtb|praia|corrida|trilha|musculacao/,'Curto beach tennis, corrida, musculação, MTB e trilhas. Tudo por diversão 😄','#caderno'],
['Formação',/quem|formacao|graduacao|graduou|formado|engenheiro|faculdade|tecnico|onde estuda/,'Fiz o técnico em Informática na EEEP Dr. José Alves da Silveira e curso Engenharia de Computação na UFC, campus de Quixadá.','#sobre'],
['Loja',/loja|lojinha|comprar|venda/,'Na lojinha, você pode escolher os itens e combinar a compra pelo WhatsApp.','/loja/']]
const log=q('#result'),ask=q('#ask'),topic=q('#topic'),modeLabel=q('#mode')
let busy=false
const info=[...faq.map(f=>f[2]),...projects.map(p=>p.join(' ')),...papers.map(p=>p[1]+' · '+p[0])]
const local=Promise.resolve().then(async()=>window.LanguageModel&&await LanguageModel.availability()==='available').catch(()=>false)
local.then(ok=>{if(ok)modeLabel.textContent='Busca com IA local neste navegador'})
function say(message,user=false,links=[]){
 const p=document.createElement('p');p.textContent=message
 if(user)p.className='user'
 for(const [title,url] of links){const a=document.createElement('a');a.href=url;if(url.startsWith('https:')){a.target='_blank';a.rel='noopener noreferrer'}a.textContent=title;p.append(a)}
 log.append(p);log.scrollTop=log.scrollHeight;q('#clear').hidden=false
 return p
}
for(const [title] of faq.slice(0,5)){
 const button=document.createElement('button');button.textContent=title
 button.onclick=()=>{if(!busy){topic.value=title;ask.requestSubmit()}}
 q('#suggestions').append(button)
}
q('#clear').onclick=()=>{if(!busy){log.replaceChildren();q('#clear').hidden=true;topic.focus()}}
ask.onsubmit=async e=>{
 e.preventDefault()
 const message=topic.value.trim()
 if(!message||busy)return
 busy=true;topic.value='';say(message,true)
 const key=normalize(message),hit=faq.find(f=>f[0]===message||f[1].test(key))
 try{
 if(hit)return say(hit[2],false,[[hit[3].startsWith('https:')?'Ver horários e agendar':'Ver no site',hit[3]]])
 const words=key.split(/[^a-z0-9]+/).filter(w=>w.length>2&&!['com','para','uma','ele','sobre','qual','quais','que','tem','william','voce','como','artigos','artigo','projetos','projeto'].includes(w)||w==='ia')
 const hits=info.map((t,i)=>({i,n:words.filter(w=>normalize(t).includes(w)).length})).filter(o=>o.n).sort((a,b)=>b.n-a.n).slice(0,3)
 if(!hits.length)return say('Não encontrei isso no site. Tente perguntar sobre Arduino, água ou o mestrado.')
 const refs=hits.map(({i})=>i<faq.length?[faq[i][0],faq[i][3]]:i<faq.length+projects.length?[projects[i-faq.length][1],'#projetos']:papers[i-faq.length-projects.length]).map(([t,u])=>u.startsWith('10.')?[u,'https://doi.org/'+u]:[t,u])
 if(await local){
 const waiting=say('Consultando o modelo local…');let session
 try{
 session=await LanguageModel.create()
 const answer=await session.prompt('Responda em português, em até 3 frases, somente com os fatos fornecidos. Se não houver informação diga que não sabe. Fatos: '+hits.map(h=>info[h.i]).join('\n')+'\nPergunta: '+message)
 return say('IA local · '+answer,false,refs)
 }catch{}finally{waiting.remove();session?.destroy()}
 }
 say('Busca local · '+info[hits[0].i],false,refs)
 }finally{busy=false}
}
