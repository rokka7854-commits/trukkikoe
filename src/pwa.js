(function(){
'use strict';
let prompt=null,offlineReady=false,failed=false,registration=null,reloading=false;
function status(){return offlineReady?(navigator.onLine?'Offline-valmis':'Offline-tilassa'):failed?'Offline-valmistelu epäonnistui':'Valmistellaan offline-käyttöä…';}
function update(){document.querySelectorAll('[data-offline]').forEach(el=>el.textContent=status());document.querySelectorAll('[data-update]').forEach(el=>el.hidden=!registration?.waiting);}
window.ForkPwa={status,hasUpdate:()=>!!registration?.waiting,activateUpdate(){if(!registration?.waiting)return;reloading=true;registration.waiting.postMessage({type:'ACTIVATE_UPDATE'});},async install(){if(!prompt)return false;const p=prompt;prompt=null;await p.prompt();await p.userChoice;return true;}};
window.addEventListener('beforeinstallprompt',ev=>{ev.preventDefault();prompt=ev;});
window.addEventListener('appinstalled',()=>{prompt=null;});
window.addEventListener('online',update);window.addEventListener('offline',update);
if('serviceWorker' in navigator&&location.protocol!=='file:'){
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(reloading)location.reload();});
 navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(reg=>{registration=reg;update();reg.addEventListener('updatefound',()=>{const worker=reg.installing;worker?.addEventListener('statechange',()=>{if(worker.state==='installed')update();});});return navigator.serviceWorker.ready;}).then(()=>{offlineReady=true;update();}).catch(()=>{failed=true;update();});
}else{failed=true;}
})();
