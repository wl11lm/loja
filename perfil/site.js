const projects=[
['TCC · UFC Quixadá','Navegação no guidão','Como acompanhar uma rota sem tirar o celular do bolso? Desenvolvi um dispositivo para ciclistas e motociclistas que mostra a próxima manobra, a distância, a rua e a previsão de chegada numa tela de papel eletrônico de 1,54 polegada.','O aplicativo Android lê as notificações do Google Maps e envia os dados por Bluetooth Low Energy a um nRF52840 com Zephyr. Nos 20 testes, o fluxo completo funcionou. A atualização parcial levou cerca de 750 ms, contra 1,9 s na atualização completa.'],
['Finalista · ESC–SBESC 2024','Água no semiárido','No semiárido, muitas famílias armazenam água em cisternas. Como acompanhar a qualidade dessa água à distância? Nosso protótipo mede pH, turbidez e sólidos dissolvidos.','Usamos um ESP32 e comunicação LoRa para transmitir as leituras. O sistema também aciona aeradores automaticamente para dificultar a reprodução de mosquitos. O projeto foi finalista da Embedded Systems Competition e deu origem a um artigo no SEMISH.'],
['IoT · Pesquisa','Sensores no campus','Participei do desenvolvimento de uma rede de sensores sem fio na UFC em Quixadá. A ideia era entender as condições ambientais do campus e investigar oportunidades de reduzir o consumo de energia.','Nos Encontros Universitários de 2025, apresentei o trabalho sobre arquitetura IoT com planejamento automatizado para eficiência energética.'],
['Extensão · Educação','Letramento digital','Na graduação, liderei uma iniciativa de letramento digital. Uma das perguntas que levei para a pesquisa foi como professores da rede pública de Quixadá usam inteligência artificial e orientam seus alunos.','O trabalho sobre letramento em IA está na seleção de publicações deste site.'],
['Sistemas embarcados · Saúde','Monitor de sinais vitais','Em um protótipo com a BitDogLab, trabalhei na integração de sensores para registrar sinais como frequência cardíaca, saturação de oxigênio e respiração.','A tela OLED mostra os sinais e o traçado do ECG. A matriz de LEDs acompanha o ritmo dos batimentos, e os botões dão acesso aos dados de engenharia e ao controle de som.']
]
const q=s=>document.querySelector(s),dlg=q('dialog'),more=q('.more'),nav=q('nav')
const papers=[["10.5753/wie.2026.28251", "Conectando Teoria e Prática: Uma Abordagem Experimental para o Ensino de Autômatos Finitos Determinísticos com Arduino"], ["10.5753/semish.2026.23839", "Protótipo de tecnologia assistiva para detecção de movimento e força dos dedos para reabilitação pós-acidente vascular cerebral (AVC)"], ["10.5753/wei.2026.22504", "Letramento Digital com Inteligência Artificial para Professores do Ensino Médio: Diagnóstico de Percepções e Proposta Formativa em Escolas Públicas"], ["10.5753/semish.2025.9243", "Sistema em Tempo Real de Monitoramento da Qualidade de Água e Prevenção de Mosquitos"], ["10.5753/eniac.2025.14421", "Optimizing Energy Savings on University Campus Using IoT and Automated Planning"], ["10.5753/wie.2025.13325", "Integração do Ensino de Programação no Currículo Escolar: Contribuições e Desafios do Projeto de Extensão Programação nas Escolas"], ["10.5753/wie.2024.242418", "PET-Recebe: Apresentando um Campus Universitário Temático na Área de Tecnologia da Informação para Estudantes de Escolas Públicas do Interior do Ceará"], ["10.5753/wie.2023.235249", "Arduino como ferramenta para ensino de programação em sistemas embarcados: Um relato de experiência"]]
const play=q('.play'),icons=['🎾','💻','🏝️','🧠','🚴‍♂️','🏋️‍♂️'],slots=[[18,16,-16],[9,47,-13],[19,77,9],[81,16,14],[91,47,10],[81,77,-12]]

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
q('#ask').onsubmit=async e=>{
 e.preventDefault()
 const question=q('#topic').value, out=q('#result'),words=normalize(question).match(/[a-z0-9]+/g)||[]
 const data=[...projects.map(p=>p.slice(1).join(' ')),...papers.map(p=>p[1]+' https://doi.org/'+p[0])]
 out.textContent='Consultando…'
 try{
 if(!window.LanguageModel||await LanguageModel.availability()!=='available')throw Error()
 const session=await LanguageModel.create()
 try{out.textContent='IA local · '+await session.prompt('Em português, responda brevemente apenas com fatos desta lista. Se faltar informação, diga isso. '+data.join('\n')+'\nPergunta: '+question)}finally{session.destroy()}
 }catch{
 const hits=data.map((t,i)=>({i,t,n:words.filter(w=>(w.length>3||['ia','iot','avc'].includes(w))&&normalize(t).includes(w)).length})).filter(o=>o.n).sort((a,b)=>b.n-a.n)
 out.textContent=hits.length?'Busca por palavras-chave':'Busca por palavras-chave · Tente Arduino, água ou campus.'
 for(const {i} of hits.slice(0,4)){const a=document.createElement('a');a.style.display='block'
 if(i<projects.length){a.href='#projetos';a.textContent=projects[i][1];a.onclick=()=>{const t=q('#cards').children[i];if(t.hidden)more.click();t.click()}}
 else{const [doi,t]=papers[i-projects.length];a.href='https://doi.org/'+doi;a.textContent=t}
 out.append(a)}
 }}
