/* Rastreio padrão FRC (tarefa 20215): pixel + clique de todo link/botão.
   Uso: <script src="https://cotacao.floridarentalcar.com.br/dicas/assets/rastreio.js" data-pagina="slug" defer></script>
   Atributos opcionais (T98284). Sem eles, nada muda para quem já usa:
   data-contato             toque no WhatsApp vira o evento padrão Contact na Meta (não use onde o GTM já manda).
   data-google="AW-1,AW-2"  carrega a etiqueta do Google (não use onde a página já tem gtag ou GTM).
   data-limpa               página com código no endereço: a visita sai por imagem, sem o código.
   data-privadas="regex"    site que troca de tela sem recarregar: endereços que entram no modo limpo.
   data-fora="regex"        idem: telas da equipe, sem nenhuma etiqueta. */
(function(){
  if(window.frcRastreio)return;
  var s=document.currentScript,PX='946623723392200';
  var pagina=(s&&s.getAttribute('data-pagina'))||location.pathname.replace(/^\/|\/$/g,'').replace(/\//g,'-')||'inicio';
  function tem(a){return !!(s&&s.hasAttribute(a))}
  function rx(a){try{return s&&s.getAttribute(a)?new RegExp(s.getAttribute(a)):null}catch(_){return null}}
  var contato=tem('data-contato'),priv=rx('data-privadas'),fora=rx('data-fora'),spa=!!(priv||fora),base=pagina,vista;
  var google=((s&&s.getAttribute('data-google'))||'').split(',').filter(function(x){return /^(AW|G)-[A-Z0-9]+$/.test(x)});
  function modo(){var p=location.pathname;return fora&&fora.test(p)?'fora':tem('data-limpa')||(priv&&priv.test(p))?'limpa':'normal'}
  function nomear(){if(!spa)return base;var p=location.pathname.replace(/^\/|\/$/g,'').split('/');if(modo()==='limpa')p=p.slice(0,1);return base+(p[0]?'-'+p.join('-').slice(0,80):'')}
  pagina=nomear();
  if(modo()==='fora'&&!spa)return;
  var EDGE='https://abjzskmxfcqsxcoybsdg.supabase.co/functions/v1/frc-pagina-evento';
  function ligar(){
  if(google.length&&!spa&&!window.gtag){
    window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
    gtag('js',new Date());google.forEach(function(x){gtag('config',x)});
    var g=document.createElement('script');g.async=true;g.src='https://www.googletagmanager.com/gtag/js?id='+google[0];document.head.appendChild(g);
  }
  if(!window.fbq){
    !function(f,b,e,v,n,t,x){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;x=b.getElementsByTagName(e)[0];x.parentNode.insertBefore(t,x)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    if(spa){fbq.disablePushState=true;fbq('set','autoConfig',false,PX)}
    fbq('init',PX);fbq('track','PageView');
  }else if(spa&&vista)fbq('trackSingle',PX,'PageView',{},{eventID:novo()}); /* a Meta ignora o 2º track PageView da mesma carga */
  }
  function img(u){var i=new Image(1,1);i.referrerPolicy='no-referrer';i.src=u}
  function limpo(){return encodeURIComponent(location.origin+(modo()==='limpa'?'/'+(spa?location.pathname.split('/')[1]:pagina):location.pathname))}
  /* gtag.js também dispara sozinho na troca de tela e lê a barra do navegador: em site assim o Google vai só por imagem. */
  function googleImg(){google.forEach(function(x){if(/^AW-/.test(x))img('https://googleads.g.doubleclick.net/pagead/viewthroughconversion/'+x.slice(3)+'/?guid=ON&script=0&url='+limpo())})}
  function medir(){
    var m=modo();
    if(m==='normal'){ligar();if(spa)googleImg()}
    else if(m==='limpa'){img('https://www.facebook.com/tr/?id='+PX+'&ev=PageView&noscript=1&dl='+limpo());googleImg()}
    vista=location.pathname;
  }
  medir();
  function novo(){return (window.crypto&&crypto.randomUUID)?crypto.randomUUID():'s'+Date.now()+Math.random().toString(16).slice(2)}
  var sid;try{sid=localStorage.getItem('frc_sid');if(!sid){sid=novo();localStorage.setItem('frc_sid',sid)}}catch(_){sid=novo()}
  var q=new URLSearchParams(location.search),utm={};
  ['utm_source','utm_medium','utm_campaign','utm_content','de','post'].forEach(function(k){if(q.get(k))utm[k]=q.get(k).slice(0,120)});
  function enviar(botao,texto,href){
    var b=JSON.stringify({sid:sid,pagina:pagina,botao:botao,texto:(texto||'').slice(0,120),href:(href||'').slice(0,400),url:location.origin+(modo()==='limpa'?'/'+(spa?location.pathname.split('/')[1]:pagina):location.pathname),utm:utm});
    try{if(navigator.sendBeacon&&navigator.sendBeacon(EDGE,new Blob([b],{type:'text/plain'})))return}catch(_){}
    try{fetch(EDGE,{method:'POST',keepalive:true,headers:{'Content-Type':'text/plain'},body:b})}catch(_){}
  }
  function nome(el,semTexto){
    var d=el.getAttribute('data-botao');if(d)return d;
    var h=(el.getAttribute('href')||'').toLowerCase();
    if(/wa\.me|whatsapp/.test(h))return 'whatsapp';
    if(/google\.[^/]+\/maps|maps\.app|goo\.gl\/maps/.test(h))return 'maps';
    if(/\.pdf($|\?)/.test(h))return 'pdf';
    if(/instagram\.com/.test(h))return 'instagram';
    if(/^tel:/.test(h))return 'telefone';
    if(/cotacao|reserv/.test(h))return 'cotacao';
    if(semTexto)return 'botao';
    return (el.innerText||el.value||'botao').trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,'-').slice(0,40)||'botao';
  }
  document.addEventListener('click',function(e){
    var el=e.target&&e.target.closest&&e.target.closest('a[href],button,input[type=submit],[data-botao]');
    if(!el)return;
    var m=modo();if(m==='fora')return;
    var b=nome(el,m==='limpa');
    if(m==='limpa')return enviar(b,'','');
    if(m==='normal')try{
      fbq('trackCustom','CliqueBotao',{pagina:pagina,botao:b});
      if(contato&&b==='whatsapp')fbq('track','Contact',{content_name:pagina});
    }catch(_){}
    enviar(b,el.innerText||el.value,el.getAttribute('href'));
  },true);
  window.frcRastreio={sid:sid,pagina:pagina,utm:utm,enviar:enviar};
  function visita(){var m=modo();if(m!=='fora')enviar('_visita','',m==='limpa'||vista===undefined?'':document.referrer)}
  visita();
  if(spa)['pushState','replaceState'].forEach(function(k){var o=history[k];history[k]=function(){var r=o.apply(this,arguments);setTimeout(trocou,0);return r}});
  if(spa)addEventListener('popstate',function(){setTimeout(trocou,0)});
  function trocou(){if(location.pathname===vista)return;pagina=nomear();medir();visita()}
})();
