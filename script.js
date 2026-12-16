const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Abrir menú' : 'Cerrar menú');
  navigation.classList.toggle('open', !isOpen);
});

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Abrir menú');
    navigation.classList.remove('open');
  });
});

const reelStage = document.querySelector('.reel-stage');
const reelBrands = [
  { name: 'Cisco', brand: 'cisco' },
  { name: 'Microsoft', brand: 'microsoft' },
  { name: 'Fortinet', brand: 'fortinet' },
  { name: 'Palo Alto Networks', brand: 'paloalto' },
  { name: 'VeloCloud', brand: 'velocloud' },
  { name: 'Check Point', brand: 'checkpoint' },
];
let reelIndex = 0;
let reelTimer;

function showReelBrand(nextIndex) {
  reelIndex = (nextIndex + reelBrands.length) % reelBrands.length;
  const label = document.createElement('span');
  label.className = 'reel-brand';
  label.textContent = reelBrands[reelIndex].name;
  reelStage.parentElement.dataset.brand = reelBrands[reelIndex].brand;
  reelStage.replaceChildren(label);
  requestAnimationFrame(() => label.classList.add('is-active'));
}

function restartReelTimer() {
  window.clearInterval(reelTimer);
  reelTimer = window.setInterval(() => showReelBrand(reelIndex + 1), 10000);
}

document.querySelectorAll('[data-reel-step]').forEach((button) => {
  button.addEventListener('click', () => {
    showReelBrand(reelIndex + Number(button.dataset.reelStep));
    restartReelTimer();
  });
});
restartReelTimer();


// Chat demostrativo: respuestas limitadas al contenido publicado en esta página.
(() => {
  const toggle=document.querySelector('#chat-toggle');
  const panel=document.querySelector('#demo-chat-panel');
  const close=document.querySelector('#chat-close');
  const form=document.querySelector('#chat-form');
  const input=document.querySelector('#chat-input');
  const messages=document.querySelector('#chat-messages');
  if(!toggle||!panel||!close||!form||!input||!messages)return;

  const wa='https://wa.me/573150516532?text=Hola%2C%20deseo%20continuar%20mi%20consulta%20con%20un%20asesor%20de%20ITPROS%20DEL%20CARIBE';
  const email='mailto:vlacursez@gmail.com';
  const clean=value=>value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();

  function addMessage(text,who='assistant',actions=[]){
    const row=document.createElement('div');
    row.className='chat-row '+(who==='user'?'user':'assistant');
    const sender=document.createElement('span');
    sender.className='chat-sender';
    sender.textContent=who==='user'?'Tú':'ITPROS DEL CARIBE';
    const bubble=document.createElement('div');
    bubble.className='chat-bubble';
    bubble.textContent=text;
    if(actions.length){
      const links=document.createElement('div');
      links.className='chat-actions';
      actions.forEach(item=>{
        const a=document.createElement('a');
        a.href=item.href;
        a.textContent=item.label;
        if(item.href.startsWith('https://')){a.target='_blank';a.rel='noopener noreferrer';}
        links.append(a);
      });
      bubble.append(links);
    }
    row.append(sender,bubble);
    messages.append(row);
    messages.scrollTop=messages.scrollHeight;
  }

  const waitMs=10000;
  toggle.disabled=true;
  toggle.setAttribute('aria-disabled','true');
  toggle.setAttribute('aria-label','Chat disponible en 10 segundos');
  toggle.title='Disponible después de 10 segundos en la página';
  let visibleTime=0;
  let visibilityMark=performance.now();
  const waitTimer=window.setInterval(()=>{
    const now=performance.now();
    if(!document.hidden)visibleTime+=now-visibilityMark;
    visibilityMark=now;
    if(visibleTime>=waitMs){
      toggle.disabled=false;
      toggle.setAttribute('aria-disabled','false');
      toggle.setAttribute('aria-label','Abrir chat de WhatsApp');
      toggle.title='';
      window.clearInterval(waitTimer);
    }
  },250);
  document.addEventListener('visibilitychange',()=>{visibilityMark=performance.now();});

  const unknown={
    text:'No tengo esa información. Voy a trasladar la conversación con un asesor. Para continuar, puedes escribirnos directamente:',
    actions:[{href:wa,label:'Continuar por WhatsApp'},{href:email,label:'Enviar correo'}]
  };
  function answer(raw){
    const q=clean(raw);
    if(/\b(hola|buenas|buenos dias|buenas tardes|buenas noches|gracias)\b/.test(q))
      return {text:'Hola. Puedo orientarte con la información publicada sobre servicios, certificaciones, misión, visión, valores, ubicación y contacto.'};

    if(/proyect|caso de exito|casos de exito|clientes|referencias/.test(q))
      return unknown;

    if(/certificacion|certiprof|aiam|i42001ia|iso ?\/?iec ?42001|auditor interno/.test(q))
      return {text:'La página presenta dos certificaciones de CertiProf:\n• Auditor interno ISO/IEC 42001:2023: orientada a evaluar evidencias y controles de un Sistema de Gestión de IA, registrar hallazgos y apoyar el seguimiento de acciones correctivas y la mejora continua.\n• AI Agent Manager: enfocada en planificar y supervisar agentes de IA, definir propósito, alcance y permisos, establecer gobernanza y supervisión humana, y medir resultados.'};

    if(/mision|misio|proposito/.test(q))
      return {text:'La misión de ITPROS DEL CARIBE es brindar soporte técnico y consultoría de TI a empresas de Barranquilla y la Región Caribe, con soluciones ajustadas a sus necesidades de infraestructura, conectividad y gestión tecnológica.'};

    if(/vision|vison/.test(q))
      return {text:'La visión es ser un aliado de confianza para las empresas de la Región Caribe, reconocido por ofrecer acompañamiento técnico responsable y soluciones de TI que evolucionan junto con su operación.'};

    if(/valores|principios/.test(q))
      return {text:'Los valores publicados son: responsabilidad técnica, transparencia, cercanía, compromiso, confidencialidad y mejora continua.'};

    if(/ubicacion|donde estan|donde se encuentran|ciudad|region|atencion presencial/.test(q))
      return {text:'La página indica atención en Barranquilla y la Región Caribe, Colombia.'};

    if(/contacto|correo|email|telefono|celular|whatsapp|llamar|numero/.test(q))
      return {text:'Contacto publicado:\nCorreo: vlacursez@gmail.com\nWhatsApp: +57 315 051 6532\nAtención: Barranquilla y Región Caribe, Colombia.',actions:[{href:wa,label:'Abrir WhatsApp'},{href:email,label:'Enviar correo'}]};

    if(/servicio|que hacen|que ofrecen|portafolio/.test(q))
      return {text:'Los servicios publicados son:\n• Consultoría en infraestructura TI.\n• Redes y conectividad empresarial.\n• Soporte técnico remoto y en sitio.\n• Gestión y mantenimiento de TI.\n• Administración de infraestructura.\n• Preparación técnica para auditorías.\n• Auditoría interna de gestión de IA.\n• Gestión de agentes de IA.'};

    if(/red|conectividad|wifi|inalambr|voz y datos/.test(q))
      return {text:'ITPROS DEL CARIBE ofrece diseño, instalación, administración y mantenimiento de redes de voz y datos, cableadas e inalámbricas.'};

    if(/soporte|incidente|equipo|sistema|aplicacion|remoto|en sitio/.test(q))
      return {text:'La página ofrece soporte técnico remoto y en sitio para incidentes de equipos, sistemas y aplicaciones, según el alcance y la modalidad acordados.'};

    if(/consultoria|asesoria|arquitectura|infraestructura/.test(q))
      return {text:'El servicio publicado incluye asesoría y diseño de arquitecturas de red, con recomendaciones ajustadas a la operación de la empresa, además de acompañamiento en servicios de red, servidores y componentes tecnológicos.'};

    if(/mantenimiento|activos tecnologicos|proveedores/.test(q))
      return {text:'La gestión y mantenimiento de TI incluye mantenimiento preventivo y correctivo, gestión de activos tecnológicos y acompañamiento a proveedores.'};

    if(/auditoria|sgia|gestion de ia/.test(q))
      return {text:'La página ofrece preparación técnica para auditorías, apoyo en la organización del área de TI y revisión de controles técnicos e infraestructura. También publica auditoría interna de sistemas de gestión de IA, con revisión de evidencias, hallazgos y seguimiento de acciones correctivas conforme a ISO/IEC 42001:2023.'};

    if(/agentes de ia|inteligencia artificial|supervision humana/.test(q))
      return {text:'El servicio de gestión de agentes de IA contempla definir propósito, alcance, permisos, supervisión humana e indicadores para incorporar agentes de IA con seguimiento claro.'};

    return unknown;
  }

  function setOpen(open){
    panel.hidden=!open;
    toggle.setAttribute('aria-expanded',String(open));
    toggle.setAttribute('aria-label',open?'Cerrar chat de demostración':'Abrir chat de WhatsApp');
    if(open)input.focus();
  }
  toggle.addEventListener('click',()=>setOpen(panel.hidden));
  close.addEventListener('click',()=>{setOpen(false);toggle.focus();});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!panel.hidden){setOpen(false);toggle.focus();}});
  form.addEventListener('submit',event=>{
    event.preventDefault();
    const text=input.value.trim();
    if(!text)return;
    addMessage(text,'user');
    input.value='';
    window.setTimeout(()=>{const result=answer(text);addMessage(result.text,'assistant',result.actions||[]);},220);
  });
})();
