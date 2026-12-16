import { AUTH_CONFIG as config } from "./auth-config.js?v=20261216-4";
const screen = document.getElementById("authScreen");
const root = document.getElementById("editorRoot");
const dots = document.getElementById("authDots");
const message = document.getElementById("authMessage");
const keys = [...document.querySelectorAll("#authKeys button")];
const storageKey = "ipri-maker-auth:";
const memory = {};
let pin = "", starting = false, failures = 0, lockedUntil = 0;
function read(key){
    try { return JSON.parse(localStorage.getItem(storageKey + key)); }
    catch { return memory[key] ?? null; }
}
function write(key,value){
    memory[key] = value;
    try { localStorage.setItem(storageKey + key, JSON.stringify(value)); } catch {}
}
const attempt = read("attempts");
if(attempt?.version === config.version){
    failures = Number(attempt.failures) || 0;
    lockedUntil = Number(attempt.lockedUntil) || 0;
}
function storeAttempts(){
    write("attempts",{version:config.version,failures,lockedUntil});
}
function refresh(){
    const remaining = Math.max(0, Math.ceil((lockedUntil-Date.now())/1000));
    if(lockedUntil && !remaining){lockedUntil=0;failures=0;storeAttempts();message.textContent="";}
    dots.setAttribute("aria-label",pin.length+"桁入力済み");
    [...dots.children].forEach((dot,i)=>dot.classList.toggle("filled",i<pin.length));
    keys.forEach(key=>key.disabled=starting||remaining>0);
    if(remaining)message.textContent="しばらくしてからお試しください（"+remaining+"秒）";
}
function input(key){
    if(starting||Date.now()<lockedUntil)return;
    if(key==="del")pin=pin.slice(0,-1);
    else if(/^[0-9]$/.test(key)&&pin.length<4)pin+=key;
    else return;
    message.textContent="";
    if(pin.length===4){verify();return;}
    refresh();
}
function loadResource(tag,attrs){
    return new Promise((resolve,reject)=>{
        const el=document.createElement(tag);
        Object.assign(el,attrs);
        const timer=setTimeout(()=>reject(new Error("resource load timed out")),15000);
        el.onload=()=>{clearTimeout(timer);resolve();};
        el.onerror=()=>{clearTimeout(timer);reject(new Error("resource load failed"));};
        document.head.appendChild(el);
    });
}
async function unlock(){
    if(starting)return;
    starting=true;refresh();
    message.textContent="認証しました。読み込んでいます…";
    try{
        await Promise.all([
            loadResource("link",{rel:"stylesheet",href:"./css/editor.css"}),
            loadResource("script",{src:"https://cdnjs.cloudflare.com/ajax/libs/fabric.js/5.3.1/fabric.min.js"})
        ]);
        const {initializeEditor}=await import("./editor.js?v=20261217-2");
        root.hidden=false;
        root.removeAttribute("inert");
        screen.classList.add("closing");
        screen.hidden=true;
        await initializeEditor();
    }catch(error){
        console.error(error);
        root.hidden=true;root.setAttribute("inert","");
        screen.hidden=false;screen.classList.remove("closing");
        message.textContent="読み込みに失敗しました。ページを再読み込みしてください。";
    }
}
function verify(){
    if(starting||Date.now()<lockedUntil||pin.length!==4)return;
    if(pin===config.passcode){
        failures=0;lockedUntil=0;storeAttempts();
        write("session",{version:config.version,expires:Date.now()+config.sessionHours*3600000});
        unlock();return;
    }
    failures++;pin="";
    if(failures>=config.maxAttempts)lockedUntil=Date.now()+config.lockoutSeconds*1000;
    storeAttempts();
    message.textContent="パスコードが正しくありません";
    const card=screen.querySelector(".authCard");
    card.classList.remove("shake");void card.offsetWidth;card.classList.add("shake");
    refresh();
}
keys.forEach(key=>key.addEventListener("click",()=>input(key.dataset.key)));
document.addEventListener("keydown",event=>{
    if(starting||event.ctrlKey||event.metaKey||event.altKey)return;
    if(/^[0-9]$/.test(event.key)){event.preventDefault();input(event.key);}
    else if(event.key==="Backspace"){event.preventDefault();input("del");}
});
const session=read("session");
if(!config.enabled||(session?.version===config.version&&session.expires>Date.now()))unlock();
else refresh();
setInterval(()=>{if(!starting&&lockedUntil)refresh();},250);
