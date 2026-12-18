(() => {
  const key = 'marreiro.avisoIA.v1';
  try { if (localStorage.getItem(key)) return; } catch {}
  const host = document.createElement('div');
  const root = host.attachShadow({mode:'open'});
  root.innerHTML = `<style>
    :host{position:fixed;z-index:30;bottom:calc(16px + env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);width:min(540px,calc(100% - 28px));color-scheme:light}
    :host(.night){color-scheme:dark}
    :host(.shop){bottom:calc(90px + env(safe-area-inset-bottom))}
    aside{display:flex;align-items:center;gap:14px;background:Canvas;color:CanvasText;border:1px solid #8991a64d;box-shadow:0 6px 30px #14204424;border-radius:18px;padding:14px 16px;font:14px/1.42 system-ui,sans-serif;text-align:left}
    b{display:block;margin-bottom:2px;font-size:15px}
    span{font-size:23px}
    button{font:600 14px system-ui;background:#284ce2;color:white;border:0;padding:11px 15px;border-radius:24px;cursor:pointer}
    button:hover{background:#1938ac}
    @media(max-width:520px){span{display:none}aside{gap:10px;padding:12px}button{padding:11px}}
    @media print{:host{display:none!important}}
  </style><aside aria-label="Aviso sobre inteligência artificial"><span aria-hidden="true">🤖</span><div><b>Um agente de IA mantém este site.</b>Algumas informações podem estar erradas ou desatualizadas. Confira os dados importantes nas fontes originais.</div><button type="button">Entendi</button></aside>`;
  if(document.getElementById('btn-carrinho')) host.classList.add('shop');
  const sync = () => host.classList.toggle('night', document.documentElement.classList.contains('dark'));
  const observer = new MutationObserver(sync);
  observer.observe(document.documentElement,{attributes:true,attributeFilter:['class']});
  sync();
  root.querySelector('button').onclick = () => {
    try {localStorage.setItem(key,'1')} catch {}
    observer.disconnect();
    host.remove();
  };
  document.body.append(host);
})();