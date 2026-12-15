(()=>{var fe="keiba-board-token",ve={get(){try{return localStorage.getItem(fe)}catch{return null}},set(e){try{localStorage.setItem(fe,e)}catch{}},del(){try{localStorage.removeItem(fe)}catch{}}};function De(e){let t=window.__kb||(window.__kb={});window.KB_API=async(a,n,s)=>{var i;t.sent=(t.sent||0)+1,t.last=`${a} ${n}`;let o;try{let p=await e(JSON.stringify({method:a,path:n,body:s||null,token:ve.get()}));t.got=(t.got||0)+1;try{o=typeof p=="string"?JSON.parse(p):p}catch{o={status:500,data:{error:`サーバーの返事が読めません: ${String(p).slice(0,200)}`}}}}catch(p){return t.failed=String(p&&p.message||p),{status:500,data:{error:"通信に失敗しました。電波の良いところでもう一度お試しください"}}}return(i=o==null?void 0:o.data)!=null&&i.token&&ve.set(o.data.token),(n==="/api/logout"||(o==null?void 0:o.status)===401&&n!=="/api/login")&&ve.del(),o}}De(async e=>{let t=await fetch(window.KB_GAS_URL,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:e,redirect:"follow"});if(!t.ok)throw new Error(`HTTP ${t.status}`);return t.text()});var _={tansho:{label:"単勝",picks:1,ordered:!0},fukusho:{label:"複勝",picks:1,ordered:!0},wakuren:{label:"枠連",picks:2,ordered:!1,frame:!0},umaren:{label:"馬連",picks:2,ordered:!1},wide:{label:"ワイド",picks:2,ordered:!1},umatan:{label:"馬単",picks:2,ordered:!0},sanrenpuku:{label:"3連複",picks:3,ordered:!1},sanrentan:{label:"3連単",picks:3,ordered:!0}};function ft(e,t){return(_[e].ordered?t:[...t].sort((s,o)=>s-o)).join("-")}function He(e,t){if(t===0)return[[]];let a=[];return e.forEach((n,s)=>{let o=e.filter((i,p)=>p!==s);for(let i of He(o,t-1))a.push([n,...i])}),a}function _e(e,t){if(t===0)return[[]];let a=[];return e.forEach((n,s)=>{for(let o of _e(e.slice(s+1),t-1))a.push([n,...o])}),a}function Q(e){var o;let t=_[e.type];if(!t)return[];let a=t.picks,n=new Map,s=[];if(e.mode==="box"){let i=[...new Set((((o=e.cols)==null?void 0:o[0])||[]).map(Number))].sort((p,y)=>p-y);if(s=t.ordered?He(i,a):_e(i,a),t.frame)for(let p of i)s.push([p,p])}else{let i=(e.cols||[]).slice(0,a).map(p=>[...new Set((p||[]).map(Number))]);if(i.length<a)return[];s=[[]];for(let p of i){let y=[];for(let u of s)for(let S of p)y.push([...u,S]);s=y}s=s.filter(p=>t.frame||new Set(p).size===p.length)}for(let i of s){if(i.some(y=>!Number.isInteger(y)||y<1||y>18))continue;let p=ft(e.type,i);n.has(p)||n.set(p,t.ordered?i:[...i].sort((y,u)=>y-u))}return[...n.values()]}function ye(e){return e.umaban!=null?String(e.umaban):e.horseId?`h:${e.horseId}`:`n:${e.name}`}function ge(e){return!!(e!=null&&e.length)&&e.every(t=>t.umaban!=null)}var vt={tansho:.2,fukusho:.2,wakuren:.225,umaren:.225,wide:.225,umatan:.25,sanrenpuku:.25,sanrentan:.275};function yt(e){let t=e.filter(i=>!i.scratched&&i.umaban!=null),a=t.filter(i=>i.odds>0);if(t.length<2||a.length<t.length*.8)return null;let n=Math.max(...a.map(i=>i.odds)),s=new Map(t.map(i=>[i.umaban,1/(i.odds>0?i.odds:n*1.5)])),o=[...s.values()].reduce((i,p)=>i+p,0);return new Map([...s].map(([i,p])=>[i,p/o]))}function Ke(e,t){let n=_[e.type]&&yt(t||[]);if(!n)return null;let s=l=>n.get(l)||0,o=[...n.keys()],i=(l,r)=>l===r?0:s(l)*s(r)/Math.max(1e-9,1-s(l)),p=(l,r,m)=>l===r||r===m||l===m?0:i(l,r)*s(m)/Math.max(1e-9,1-s(l)-s(r)),y=(l,r,m)=>p(l,r,m)+p(l,m,r)+p(r,l,m)+p(r,m,l)+p(m,l,r)+p(m,r,l),u=(l,r)=>i(l,r)+i(r,l),S=l=>o.reduce((r,m)=>r+(m===l?0:o.reduce((d,f)=>d+(f===l||f===m?0:y(l,m,f)),0)),0)/2,T=(l,r)=>o.reduce((m,d)=>m+(d===l||d===r?0:y(l,r,d)),0),w=l=>t.filter(r=>!r.scratched&&r.waku===l&&n.has(r.umaban)).map(r=>r.umaban),$=l=>{switch(e.type){case"tansho":return s(l[0]);case"fukusho":return S(l[0]);case"umaren":return u(l[0],l[1]);case"wide":return T(l[0],l[1]);case"umatan":return i(l[0],l[1]);case"sanrenpuku":return y(l[0],l[1],l[2]);case"sanrentan":return p(l[0],l[1],l[2]);case"wakuren":{let r=w(l[0]),m=w(l[1]),d=0;for(let f of r)for(let g of m)f!==g&&(d+=l[0]===l[1]?u(f,g)/2:u(f,g));return d}default:return 0}},v=Q(e).map(l=>{var f;let r=$(l),m=e.type==="tansho"&&((f=t.find(g=>g.umaban===l[0]))==null?void 0:f.odds)||0,d=m>0?Math.round(m*100):r>0?Math.max(110,Math.floor((1-vt[e.type])/r*100/10)*10):null;return{combo:l,prob:r,pay:d}}).filter(l=>l.pay);if(!v.length)return null;let j=v.map(l=>l.pay),I=(Number(e.amount)||100)/100,E=Math.min(...j),h=Math.max(...j),b=Math.min(1,v.reduce((l,r)=>l+r.prob,0));return{min:E,max:h,hitMin:Math.round(E*I),hitMax:Math.round(h*I),hitProb:b,perCombo:v}}var O=document.getElementById("app"),k={me:null,info:null,venue:null},c=e=>String(e!=null?e:"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),R=e=>e==null?"-":`${Number(e).toLocaleString("ja-JP")}円`,J=e=>e==null?"-":`${e}%`,Re=["日","月","火","水","木","金","土"],Ve=e=>{let t=new Date(`${e}T12:00:00+09:00`);return`${t.getMonth()+1}/${t.getDate()}(${Re[t.getDay()]})`},$e=e=>new Date(e).toLocaleString("ja-JP",{timeZone:"Asia/Tokyo",month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"}),re=e=>e?`<span class="grade ${c(e)}">${c(e)}</span>`:"";function C(e){let t=document.getElementById("toast");t.textContent=e,t.classList.add("show"),clearTimeout(C.timer),C.timer=setTimeout(()=>t.classList.remove("show"),2500)}var ke=0,We=null;function Ge(e){ke=Math.max(0,ke+e);let t=document.getElementById("progress");t&&(clearTimeout(We),ke>0?We=setTimeout(()=>t.classList.add("on"),120):t.classList.remove("on"))}async function X(e,t){e&&(e.disabled=!0,e.classList.add("loading"));try{return await t()}finally{e&&e.isConnected&&(e.disabled=!1,e.classList.remove("loading"))}}function ze({message:e,ok:t="OK",input:a=null}){return new Promise(n=>{let s=document.createElement("div");s.className="dlg",s.innerHTML=`<div class="dlg-back"></div><div class="dlg-box" role="dialog" aria-modal="true">
      <p>${c(e)}</p>
      ${a?`<input class="dlg-in" ${a.inputmode?`inputmode="${a.inputmode}"`:""} autocomplete="off">`:""}
      <div class="dlg-btns"><button class="btn" data-v="0">やめる</button><button class="btn ${t==="削除する"?"danger":"primary"}" data-v="1">${c(t)}</button></div></div>`,document.body.appendChild(s);let o=s.querySelector(".dlg-in"),i=p=>{s.remove(),n(p)};s.querySelector('[data-v="0"]').onclick=()=>i(a?null:!1),s.querySelector(".dlg-back").onclick=()=>i(a?null:!1),s.querySelector('[data-v="1"]').onclick=()=>i(a?o.value.trim()||null:!0),(o||s.querySelector('[data-v="1"]')).focus()})}function we(e,t){let a=document.createElement("div");a.className="dlg",a.innerHTML=`<div class="dlg-back"></div><div class="dlg-box sheet" role="dialog" aria-modal="true" aria-label="${c(e)}">
    <h2>${c(e)}</h2><div class="sheet-body">${t}</div>
    <div class="dlg-btns"><button class="btn primary" data-v="1">閉じる</button></div></div>`,document.body.appendChild(a);let n=()=>a.remove();a.querySelector(".dlg-back").onclick=n,a.querySelector('[data-v="1"]').onclick=n,a.querySelector('[data-v="1"]').focus()}document.addEventListener("click",e=>{let t=e.target.closest("[data-help]");t&&(e.preventDefault(),t.dataset.help==="bets"&&we("馬券の種類",pt()),t.dataset.help==="ways"&&we("買い方のちがい",$t()),t.dataset.help==="marks"&&we("印の意味",ut()))});var gt=(e,t)=>ze({message:e,ok:t}),kt=(e,t={})=>ze({message:e,input:t});async function ae(e,t,a){let n=document.getElementById("busy-pop");n.querySelector("span").textContent=e,n.classList.add("show");try{let s=await t();return n.classList.remove("show"),a&&C(`✓ ${a}`),s}catch(s){throw n.classList.remove("show"),s}}async function K(e,t={}){let a,n;(t.method||"GET")!=="GET"&&G.clear(),t.quiet||Ge(1);try{if(window.KB_API)({status:a,data:n}=await window.KB_API(t.method||"GET",e,t.body));else{let o=await fetch(e,{method:t.method||"GET",headers:t.body?{"Content-Type":"application/json"}:{},body:t.body?JSON.stringify(t.body):void 0});a=o.status,n=await o.json().catch(()=>({}))}}finally{t.quiet||Ge(-1)}if(n||(n={}),a===401&&!e.startsWith("/api/login"))throw F.go("#/login",{replace:!0}),new Error(n.error);if(a===404&&n.error==="見つかりません"&&(n.error="サーバー側（GAS）が古いため、この画面はまだ使えません。管理者の人に、GAS の Code.js・index.html を貼り直して「新バージョン」でデプロイしてもらってください。"),a>=400){let o=new Error(n.error||`エラー (${a})`);throw o.data=n,o}return n}var G=new Map,q=0,wt=4e3;async function se(e){let t=G.get(e);if(t!=null&&t.promise)try{return await t.promise}catch{G.delete(e)}else if(t){if(Date.now()-t.at>wt){let n=q;K(e,{quiet:!0}).then(s=>{if(G.set(e,{data:s,at:Date.now()}),n===q&&!k.dirty&&JSON.stringify(s)!==JSON.stringify(t.data)){let o=window.scrollY;Ee().then(()=>window.scrollTo(0,o))}}).catch(()=>{})}return t.data}let a=await K(e);return G.set(e,{data:a,at:Date.now()}),a}function qe(e,t=400){setTimeout(()=>{for(let a of e){if(G.has(a))continue;let n=K(a,{quiet:!0}).then(s=>(G.set(a,{data:s,at:Date.now()}),s));n.catch(()=>G.delete(a)),G.set(a,{promise:n})}},t)}var xt={home:"レース",rank:"ランキング",admin:"管理",me:"マイページ",members:"メンバー",member:"メンバー",help:"使い方"};function V(e){let t=k.me;if(document.getElementById("menu-btn").hidden=!t,document.getElementById("nav-admin").hidden=!(t!=null&&t.isAdmin),document.getElementById("page-title").textContent=xt[e]||"",t){let a=(t.name||"?").slice(0,1);document.getElementById("me-big").textContent=a,document.getElementById("me-big").style.background=ee(t),document.getElementById("me-name").textContent=t.name,document.getElementById("me-role").textContent=t.isAdmin?"管理者":"メンバー"}document.querySelectorAll("[data-nav]").forEach(a=>a.classList.toggle("active",a.dataset.nav===e)),Ne()}var Y=document.getElementById("drawer"),Be=document.getElementById("menu-btn");function St(){var e;Y.hidden=!1,requestAnimationFrame(()=>Y.classList.add("open")),Be.setAttribute("aria-expanded","true"),document.body.classList.add("lock"),(e=Y.querySelector(".drawer-panel a, .drawer-panel button"))==null||e.focus({preventScroll:!0})}function Ne(){Y.hidden||(Y.classList.remove("open"),Be.setAttribute("aria-expanded","false"),document.body.classList.remove("lock"),setTimeout(()=>{Y.classList.contains("open")||(Y.hidden=!0)},200))}Be.onclick=St;Y.addEventListener("click",e=>{e.target.closest("[data-close], a[data-nav]")&&Ne()});document.addEventListener("keydown",e=>{e.key==="Escape"&&Ne()});document.getElementById("logout").onclick=async()=>{await K("/api/logout",{method:"POST"}),k.me=null,F.go("#/login")};function Et(e){let t=(n,s=14)=>`<span class="sk" style="width:${n};height:${s}px"></span>`,a=(n,s="")=>`<div class="card sk-card ${s}">${n}</div>`;return e==="race"?`<div class="sk-row">${t("42%",36)}${t("26%",36)}</div>
      ${a(`${t("18%",24)}${t("40%",14)}${t("70%",30)}${t("85%",26)}`,"sk-hero")}
      ${a(`<div class="sk-row">${t("22%",44)}${t("22%",44)}${t("22%",44)}${t("22%",44)}</div>`)}
      ${a(Array.from({length:5},()=>`<div class="sk-row">${t("40px",40)}${t("60%",40)}${t("40px",40)}</div>`).join(""))}`:`${a(`<div class="sk-row">${t("30%",48)}${t("30%",48)}${t("30%",48)}</div>`)}
    ${a(`${t("20%",24)}${t("65%",32)}${t("80%",16)}`,"sk-hero")}
    ${a(`${t("50%",22)}`)}${a(`${t("50%",22)}`)}`}async function Ee(){let t=(F.get().slice(1)||"/").split("/").filter(Boolean),a=++q;k.dirty=!1;let n=setTimeout(()=>{a===q&&k.me&&(O.innerHTML=Et(t[0]==="r"?"race":"home"))},150);try{if(k.info||(t.length||qe(["/api/home"],0),k.info=await K("/api/me"),k.me=k.info.user),t[0]==="help")return la(t[1]);if(!k.me&&t[0]!=="login"){F.go("#/login",{replace:!0});return}return t[0]==="login"?Mt():t[0]==="r"?await Te(t[1],t[2]):t[0]==="rank"?await ct(t[1]):t[0]==="admin"?await ht():t[0]==="me"?await be(k.me.id):t[0]==="u"&&t[1]?await be(t[1]):t[0]==="members"?await sa():await Rt(t[0]==="d"?t[1]:null)}catch(s){s.message&&a===q&&(O.innerHTML=`<div class="card error">${c(s.message)}</div>`)}finally{clearTimeout(n)}}var F=(()=>{var n,s;let e=(s=(n=window.google)==null?void 0:n.script)==null?void 0:s.history,t=e?"":location.hash,a=()=>{window.scrollTo(0,0),Ee()};if(e)e.setChangeHandler(o=>{var i;t=(i=o.location)!=null&&i.hash?`#${o.location.hash}`:"",a()});else{let o=()=>{location.hash!==t&&(t=location.hash,a())};window.addEventListener("popstate",o),window.addEventListener("hashchange",o)}return{get:()=>t,set(o){t=o;try{e?e.replace(null,null,o.slice(1)):history.replaceState(null,"",o)}catch{}},go(o,{replace:i=!1}={}){if(o===t){a();return}t=o;try{e?(i?e.replace:e.push)(null,null,o.slice(1)):history[i?"replaceState":"pushState"](null,"",o)}catch{}a()},start(){window.__kb&&(window.__kb.started=!0),Ee()}}})();document.addEventListener("click",e=>{let t=e.target.closest('a[href^="#"]');!t||t.target||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.button||(e.preventDefault(),F.go(t.getAttribute("href")))});window.addEventListener("error",e=>{document.getElementById("boot-loading")&&(O.innerHTML=`<div class="card error">画面の読み込みでエラーが起きました：${c(e.message)}</div>`)});setTimeout(()=>{let e=document.getElementById("boot-loading");e&&(e.textContent="読み込みに時間がかかっています…（通信が遅いか、サーバーでエラーが起きている可能性があります）")},15e3);F.start();function Mt(){var t;V(null);let e=(t=k.info)==null?void 0:t.needPasscode;O.innerHTML=`
  <form class="card login" id="login">
    <h1>🏇 競馬予想ボード</h1>
    <p class="muted small">仲間内で予想を共有するためのページです。初めての人は、名前と暗証番号を決めて登録してください。</p>
    <label class="field"><span>名前（ニックネーム）</span><input name="name" maxlength="20" autocomplete="username" required></label>
    <label class="field"><span>暗証番号（4〜8桁の数字）</span><input name="pin" type="password" inputmode="numeric" pattern="\\d{4,8}" autocomplete="current-password" required></label>
    ${e?'<label class="field"><span>合言葉（初回登録のときだけ）</span><input name="passcode" autocomplete="off"></label>':""}
    <p class="error" id="err"></p>
    <button class="btn primary" style="width:100%">ログイン / 登録</button>
    <a class="login-help" href="#/help">はじめての人へ・使い方を見る</a>
  </form>`,document.getElementById("login").onsubmit=async a=>{a.preventDefault();let n=new FormData(a.target);try{let s=await X(a.target.querySelector("button"),()=>K("/api/login",{method:"POST",body:Object.fromEntries(n)}));k.me=s.user,k.info.user=s.user,F.go("#/")}catch(s){document.getElementById("err").textContent=s.message}}}var Tt={G1:1,G2:2,G3:3,L:4},Z=e=>Tt[e]||9;function ie(e){return e==null?"":e>=1e4?"p4":e>=5e3?"p3":e>=1e3?"p2":"p1"}var Qe=e=>`<span class="pay ${ie(e)}">${R(e)}</span>${e>=1e4?'<span class="man">万馬券</span>':""}`;function Ze(e){let t=new Date(e).getTime()-Date.now();if(t<=0)return"発走済み";let a=Math.floor(t/6e4);if(a<60)return`締切まであと${a}分`;let n=Math.floor(a/60);return n<24?`締切まであと${n}時間${a%60}分`:`締切まであと${Math.floor(n/24)}日`}var ue=new Set((()=>{try{return JSON.parse(sessionStorage.getItem("openVenues")||"[]")}catch{return[]}})()),jt=()=>{try{sessionStorage.setItem("openVenues",JSON.stringify([...ue]))}catch{}},Xe="keiba-board-hits-seen",et=()=>{try{return new Set(JSON.parse(localStorage.getItem(Xe)||"[]"))}catch{return new Set}};function It(e){let t=et();e.forEach(a=>t.add(a)),localStorage.setItem(Xe,JSON.stringify([...t].slice(-200)))}function Je(e=70){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;let t=document.createElement("div");t.className="confetti",t.setAttribute("aria-hidden","true");let a=["#ff4f8b","#ffd23f","#00a862","#3fa9f5","#9b6bff","#ff9f1c"];t.innerHTML=Array.from({length:e},(n,s)=>`<i style="left:${Math.random()*100}%;background:${a[s%a.length]};animation-delay:${(Math.random()*.6).toFixed(2)}s;animation-duration:${(2.2+Math.random()*1.6).toFixed(2)}s;--dx:${Math.round(Math.random()*160-80)}px;--r:${Math.round(Math.random()*720)}deg;width:${6+Math.round(Math.random()*6)}px"></i>`).join(""),document.body.appendChild(t),setTimeout(()=>t.remove(),4800)}var tt=e=>`${c(e.race.venue||"")}${e.race.raceNo}R ${c(e.race.name||"")}`,at=e=>{var t,a;return e.best?`${((t=_[e.best.type])==null?void 0:t.label)||""} ${e.best.combo.join((a=_[e.best.type])!=null&&a.ordered?"→":"-")}`:""};function At(e){return e!=null&&e.length?`<section class="hits" aria-label="最近の的中">
    <h2 class="hits-h">🎉 最近の的中</h2>
    <div class="hits-list">${e.map(t=>`<a class="hit-card ${t.ret>=1e4?"big":""} ${t.user.id===k.me.id?"me":""}" href="#/r/${t.race.id}/all">
      <span class="hc-av" style="background:${ee(t.user)}">${c(t.user.name.slice(0,1))}</span>
      <span class="hc-main"><b class="one">${c(t.user.name)}${t.user.id===k.me.id?'<span class="you">あなた</span>':""}</b>
        <small class="one">${tt(t)}</small>
        <small class="one">${c(at(t))}</small></span>
      <span class="hc-pay"><b>${R(t.ret)}</b><small>${t.invest?`回収 ${Math.round(t.ret/t.invest*100)}%`:""}</small></span>
    </a>`).join("")}</div></section>`:""}function Lt(e){if(!(e!=null&&e.length))return;let t=et(),a=e.filter(o=>!t.has(o.key));if(!a.length)return;It(a.map(o=>o.key));let n=a.filter(o=>o.user.id===k.me.id).sort((o,i)=>i.ret-o.ret)[0],s=a.filter(o=>o.ret>=1e4).sort((o,i)=>i.ret-o.ret)[0];if(n){Je(110);let o=document.createElement("div");o.className="dlg",o.innerHTML=`<div class="dlg-back"></div><div class="dlg-box hit-pop" role="dialog" aria-modal="true">
      <div class="hp-burst" aria-hidden="true">🎯</div>
      <h2>的中おめでとう！</h2>
      <p class="hp-race">${tt(n)}</p>
      <p class="hp-ticket">${c(at(n))}</p>
      <p class="hp-ret"><b>${R(n.ret)}</b><small>払戻（購入 ${R(n.invest)}）</small></p>
      <div class="dlg-btns"><a class="btn" href="#/r/${n.race.id}/result">結果を見る</a><button class="btn primary" data-v="1">やったー</button></div></div>`,document.body.appendChild(o);let i=()=>o.remove();o.querySelector(".dlg-back").onclick=i,o.querySelector('[data-v="1"]').onclick=i,o.querySelector("a").onclick=i}else s?(Je(70),C(`🎉 ${s.user.name}さんが ${s.race.venue}${s.race.raceNo}R で ${R(s.ret)} 的中！`)):C(`🎉 ${a[0].user.name}さんが ${a[0].race.venue}${a[0].race.raceNo}R で的中！`)}var Me="keiba-board-help-tip";async function Rt(e){var S,T;V("home");let t=q,a=await se(`/api/home${e?`?date=${e}`:""}`);if(t!==q)return;let{dates:n,races:s}=a;e=a.date;let o=k.info.today,i=[...new Set(s.map(w=>w.venue))],p=s.filter(w=>Z(w.grade)<=3).sort((w,$)=>Z(w.grade)-Z($.grade)||w.raceNo-$.raceNo),y=qt(n,e,o),u=!localStorage.getItem(Me);O.innerHTML=`
    ${y}
    ${At(a.hits)}
    ${u?'<div class="card help-tip"><span class="ht-ic" aria-hidden="true">?</span><a href="#/help"><b>はじめての人へ</b><small>予想のしかた・馬券の種類・用語をまとめました</small></a><button class="ht-x" aria-label="閉じる">×</button></div>':""}
    ${s.length?"":`<div class="card muted">${Ve(e)} のレースはまだ取得されていません。出馬表は通常、開催の2日前（木曜）ごろに出ます。${k.me.isAdmin?'<br><a href="#/admin">管理画面</a>から手動で取得もできます。':""}</div>`}
    ${p.length?`<div class="features">${p.map(Nt).join("")}</div>`:""}
    ${(S=a.ahead)!=null&&S.length?`<section class="ahead" aria-label="この先の大レース">
      <h2 class="ahead-h">この先の大レース<small>登録馬が出ています。枠順確定前でも印を付けられます</small></h2>
      <div class="ahead-list">${a.ahead.map(w=>Pt(w,o)).join("")}</div></section>`:""}
    ${i.map(w=>{let $=s.filter(h=>h.venue===w),v=[...$].sort((h,b)=>Z(h.grade)-Z(b.grade)||b.raceNo-h.raceNo).find(h=>h.raceNo===11||h.grade)||$.at(-1),j=$.filter(h=>h.mine).length,I=$.filter(h=>h.hasResult).length,E=`${e}:${w}`;return`<details class="card venue" data-key="${c(E)}" ${ue.has(E)?"open":""}>
        <summary>
          <span class="venue-name">${c(w)}</span>
          <span class="v-info">
            <span class="v-sub">${$[0].kai?`${$[0].kai}回${c(w)}${$[0].day}日目 ・ `:""}${I===$.length?"全R確定":I?`${I}/${$.length}R確定`:`${$.length}R`}</span>
            ${v?`<span class="v-main">${v.raceNo}R ${re(v.grade)}${c(v.name)}</span>`:""}
          </span>
          <span class="v-mine ${j?"on":""}">予想<b>${j}</b>/${$.length}</span>
          <span class="chev" aria-hidden="true"></span>
        </summary>
        <div class="races">${$.map(Ct).join("")}</div>
      </details>`}).join("")}`,Lt(a.hits),(T=O.querySelector(".help-tip .ht-x"))==null||T.addEventListener("click",w=>{localStorage.setItem(Me,"1"),w.target.closest(".help-tip").remove()}),O.querySelectorAll("details.venue").forEach(w=>{w.addEventListener("toggle",()=>{w.open?ue.add(w.dataset.key):ue.delete(w.dataset.key),jt()})}),qe(p.slice(0,3).map(w=>`/api/races/${w.id}`))}function qt(e,t,a){var S,T;if(!e.length)return'<div class="card muted small">まだレース情報がありません</div>';let n=Math.max(3,Math.min(5,Math.floor((Math.min(innerWidth,980)-120)/64))),s=Math.max(0,e.findIndex(w=>w.date===t)),o=Math.min(Math.max(0,s-Math.floor(n/2)),Math.max(0,e.length-n)),i=e.slice(o,o+n),p=(S=e[s-1])==null?void 0:S.date,y=(T=e[s+1])==null?void 0:T.date,u=w=>{var I;let $=new Date(`${w.date}T12:00:00+09:00`),v=$.getDay(),j=(I=w.top)==null?void 0:I.grade;return`<a class="day ${w.date===t?"on":""} ${w.date===a?"today":""} ${v===0?"sun":v===6?"sat":""}" href="#/d/${w.date}" ${w.date===t?'aria-current="date"':""} aria-label="${$.getMonth()+1}月${$.getDate()}日${j?` ${c(j)}あり`:""}">
      <span class="wd">${w.date===a?"今日":Re[v]}</span>
      <b><small>${$.getMonth()+1}/</small>${$.getDate()}</b>
      ${j?`<i class="day-g ${c(j)}">${c(j)}</i>`:""}
    </a>`};return`<nav class="datebar" id="dates" aria-label="開催日">
    <a class="day-arrow ${p?"":"off"}" ${p?`href="#/d/${p}"`:'aria-disabled="true"'} aria-label="前の開催日">‹</a>
    <div class="days" style="--n:${i.length}">${i.map(u).join("")}</div>
    <a class="day-arrow ${y?"":"off"}" ${y?`href="#/d/${y}"`:'aria-disabled="true"'} aria-label="次の開催日">›</a>
  </nav>`}function Bt(e){let t=0;for(let a of String(e||""))t+=/[\x20-\x7e｡-ﾟ]/.test(a)?.55:1;return Math.max(4,Math.round(t*10)/10)}function Nt(e){let t=e.hasResult?`<span class="one">1着 <b>${c(e.winner||"")}</b></span>${e.topPay?`<span class="f-pay">3連単 ${Qe(e.topPay)}</span>`:""}`:`<span class="f-count">${e.postAt?Ze(e.postAt):""}</span>${e.favorite?`<span class="one">1番人気 <b>${c(e.favorite)}</b></span>`:""}`;return`<a class="feature g-${c(e.grade)}" href="#/r/${e.id}">
    <div class="f-top"><span class="f-grade">${c(e.grade)}</span><span class="one">${c(e.venue)}${e.raceNo}R　${c(e.startTime||"")}発走　${c(e.course||"")}</span></div>
    <div class="f-name" style="--len:${Bt(e.name)}"><span class="one">${c(e.name)}</span></div>
    <div class="f-foot">${t}</div>
    <div class="f-cta"><span class="one">${e.predictionCount?`${e.predictionCount}人が予想中`:"まだ誰も予想していません"}</span>
      <span class="f-btn">${e.hasResult?"結果を見る":e.mine?"予想を見直す":"予想する"} →</span></div>
  </a>`}function Pt(e,t){let a=new Date(`${e.date}T12:00:00+09:00`),n=Math.round((a-new Date(`${t}T12:00:00+09:00`))/864e5);return`<a class="ahead-card g-${c(e.grade)}" href="#/r/${e.id}">
    <div class="ah-date"><b>${a.getMonth()+1}/${a.getDate()}</b><span>(${Re[a.getDay()]})</span><i>あと${n}日</i></div>
    <div class="ah-main">
      <div class="ah-name">${re(e.grade)}${c(e.name)}</div>
      <div class="ah-meta">${c(e.venue||"")}${e.raceNo}R${e.course?`・${c(e.course)}`:""}${e.headcount?`・${e.drawFixed?"":"登録"}${e.headcount}頭`:""}</div>
    </div>
    <div class="ah-side ${e.mine?"mine":""}">${e.mine?"予想済":e.predictionCount?`<b>${e.predictionCount}</b>人`:"予想する"}</div>
  </a>`}function Ct(e){let t=e.hasResult?`<span class="pay ${ie(e.topPay)}">${e.topPay?R(e.topPay):"確定"}</span><small>${e.topPay?"3連単":""}</small>`:`<b>${e.predictionCount}</b><small>人が予想</small>`,a=e.hasResult&&e.winner?`1着 ${c(e.winner)}`:`${c(e.startTime||"")}　${c(e.course||"")}${e.headcount?`　${e.headcount}頭`:""}`;return`<a class="race-item ${Z(e.grade)<=3?`ri-${c(e.grade)}`:""}" href="#/r/${e.id}">
    <div class="race-no ${e.mine?"mine":""}" ${e.mine?'title="予想済み"':""}>${e.raceNo}R</div>
    <div class="ri-main"><div class="race-name">${re(e.grade)}${c(e.name)}</div><div class="race-meta">${a}</div></div>
    <div class="ri-side">${t}</div>
  </a>`}var U=["◎","○","▲","△","☆","✓"],de={card:'<path d="M4 5h16M4 10h16M4 15h16M4 20h10"/>',all:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.2c3 .2 5 2.5 5 5.8"/>',result:'<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4v1.5A3.5 3.5 0 0 0 7.5 11M17 6h3v1.5a3.5 3.5 0 0 1-3.5 3.5M12 14v4M8.5 20.5h7"/>',talk:'<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 3.5V17A2.5 2.5 0 0 1 4 14.5z"/>'},me=(e,t,a,n)=>`<button data-tab="${e}">
  <span class="tab-ico"><svg viewBox="0 0 24 24" aria-hidden="true">${a}</svg>${n?`<span class="cnt">${n}</span>`:""}</span>
  <span class="tab-label">${t}</span></button>`;async function Te(e,t){var h,b,l,r,m,d,f;V("home");let a=q,n=await se(`/api/races/${e}`),s=n.sameDay||(await se(`/api/races?date=${n.race.date}`)).races;if(a!==q)return;let o=s.filter(g=>g.venue===n.race.venue).sort((g,M)=>g.raceNo-M.raceNo),i=o.findIndex(g=>g.id===e),p=o[i-1],y=o[i+1],{race:u,started:S}=n;document.getElementById("page-title").textContent=`${u.venue}${u.raceNo}R`;let T=n.predictions.find(g=>g.user.id===k.me.id),w={marks:{...(T==null?void 0:T.marks)||{}},tickets:((T==null?void 0:T.tickets)||[]).map(({type:g,mode:M,cols:A,amount:B})=>({type:g,mode:M,cols:A,amount:B})),comment:(T==null?void 0:T.comment)||""};k.savedOnce=!!T;let $=S&&!k.me.isAdmin;t||(t=(h=u.result)!=null&&h.confirmed?"result":"card");let v=u.entries||[],j=(b=u.result)!=null&&b.confirmed?'<span class="status closed">確定</span>':S?'<span class="status closed">発走済み・結果待ち</span>':u.postAt?`<span class="status">${Ze(u.postAt)}（${$e(u.postAt)}締切）</span>`:"";O.innerHTML=`
    <nav class="subnav" aria-label="レースの移動">
      <a class="back-pill" href="#/d/${u.date}"><span aria-hidden="true">‹</span>${Ve(u.date)} ${c(u.venue)}</a>
      <span class="race-step">
        ${p?`<a href="#/r/${p.id}" aria-label="前のレース">‹ ${p.raceNo}R</a>`:'<span class="off">‹</span>'}
        <b>${u.raceNo}R</b>
        ${y?`<a href="#/r/${y.id}" aria-label="次のレース">${y.raceNo}R ›</a>`:'<span class="off">›</span>'}
      </span>
    </nav>
    <div class="card race-head hero ${Z(u.grade)<=3?`hero-${c(u.grade)}`:""}">
      <a class="src-link" href="${c(u.sourceUrl)}" target="_blank" rel="noopener">元のページ ↗</a>
      ${u.grade?`<span class="hero-grade">${c(u.grade)}</span>`:""}<h1><small>${c(u.venue)}${u.raceNo}R</small>${c(u.name)}</h1>
      <div class="facts">${[u.startTime&&`${u.startTime}発走`,u.course,u.headcount&&`${u.headcount}頭`,(u.weather||u.baba)&&[u.weather,u.baba&&`馬場${u.baba}`].filter(Boolean).join("・")].filter(Boolean).map(g=>`<span>${c(g)}</span>`).join("")}</div>
      ${u.conditions?`<div class="sub small">${c(u.conditions)}</div>`:""}
      ${Kt(u,S)}
      ${j}
      ${v.length&&!ge(v)?'<span class="status predraw">枠順未確定・出走予定馬</span>':""}
      ${u.oddsUpdatedAt&&!((l=u.result)!=null&&l.confirmed)?`<span class="odds-at">オッズ ${$e(u.oddsUpdatedAt)}更新</span>`:""}
    </div>
    <div class="tabs" id="tabs" style="--n:${(m=(r=u.result)==null?void 0:r.order)!=null&&m.length?4:3}">
      ${me("card","出馬表",de.card)}
      ${me("all","みんな",de.all,n.predictions.length+n.hiddenCount)}
      ${(f=(d=u.result)==null?void 0:d.order)!=null&&f.length?me("result","結果",de.result):""}
      ${me("talk","コメント",de.talk,n.comments.length)}
    </div>
    <div id="pane"></div>`;let I={card:()=>Ie(n,w,$),all:()=>zt(n),result:()=>Zt(n),talk:()=>ea(n)},E=g=>{I[g]||(g="card"),document.querySelectorAll("#tabs button").forEach(M=>M.classList.toggle("on",M.dataset.tab===g)),I[g](),F.set(`#/r/${e}/${g}`)};document.getElementById("tabs").onclick=g=>{var A;let M=(A=g.target.closest("[data-tab]"))==null?void 0:A.dataset.tab;M&&E(M)},E(t),qe([y,p].filter(Boolean).map(g=>`/api/races/${g.id}`)),!v.length&&t==="card"&&document.getElementById("pane").insertAdjacentHTML("afterbegin",'<div class="notice">出馬表がまだ取得されていません。出走馬が決まると自動で表示されます。</div>')}function st(e){return e.rank==null?"fx":e.rank<=3?`f${e.rank}`:e.rank<=5?"f4":"f9"}function Ot(e){return e!=null&&e.length?`<span class="form" aria-label="近走の着順 ${e.map(t=>t.rankText||"-").join("、")}">${e.slice(0,5).map(t=>{var a;return`<i class="${st(t)}">${(a=t.rank)!=null?a:c((t.rankText||"-").slice(0,1))}</i>`}).join("")}</span>`:'<span class="form none">近走なし</span>'}function Dt(e){let[t,a,n]=e.split("-");return`${t===k.info.today.slice(0,4)?"":`${t.slice(2)}/`}${Number(a)}/${Number(n)}`}var oe={horse:e=>`https://db.netkeiba.com/horse/${encodeURIComponent(e)}/`,pedigree:e=>`https://db.netkeiba.com/horse/ped/${encodeURIComponent(e)}/`,race:e=>`https://db.netkeiba.com/race/${encodeURIComponent(e)}/`,search:"https://db.netkeiba.com/?pid=horse_top"},Ht=e=>`https://www.youtube.com/results?search_query=${encodeURIComponent(e)}`,_t=/(新馬|未勝利|勝クラス|オープン|以上|歳)$/,nt=e=>!!e&&!_t.test(e.replace(/\s/g,""));function ot({date:e,venue:t,name:a,raceNo:n}){let[s,o,i]=(e||"").split("-");return nt(a)?`${s||""} ${a}`.trim():`${s?`${s}年${Number(o)}月${Number(i)}日`:""} ${t||""}${n?`${n}R`:""} ${a||""}`.trim()}var te=(e,t,a="")=>`<a class="yt ${a}" href="${c(Ht(e))}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 7.5v9l7.5-4.5z"/></svg>${t}</a>`,pe=(e,t,a="")=>`<a class="ext ${a}" href="${c(e)}" target="_blank" rel="noopener">${t}<span aria-hidden="true">↗</span></a>`;function Kt(e,t){var s;let a=Number((e.date||"").slice(0,4)),n=[];return(t||(s=e.result)!=null&&s.confirmed)&&n.push(te(ot(e),"このレースの映像")),nt(e.name)&&a&&(n.push(te(`${a-1} ${e.name}`,`${a-1}年の${e.name}`)),n.push(te(`${e.name} JRA`,"過去の映像を探す"))),n.length?`<div class="vid-links">${n.join("")}</div>`:""}var je=e=>String(e||"").replace(/[▲△☆◇★\s　]/g,""),it=(e,t)=>{let a=je(e),n=je(t);return!!a&&!!n&&(a===n||a.startsWith(n)||n.startsWith(a))},lt=e=>{var t,a;return!!(e.jockey&&((a=(t=e.past)==null?void 0:t[0])!=null&&a.jockey)&&!it(e.jockey,e.past[0].jockey))};function Ue(e){var i;if(!e.jockey)return"";let t=(e.past||[]).filter(p=>it(p.jockey,e.jockey)),a=t.filter(p=>p.rank===1).length,n=t.filter(p=>p.rank&&p.rank<=3).length,s=(i=e.past)!=null&&i.length?t.length?`この馬では近${e.past.length}走中 ${t.length}回騎乗（${a}勝・3着内${n}回）`:`この馬には近${e.past.length}走で初騎乗`:"",o=lt(e);return`<div class="jk">
    <span class="jk-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="7" r="3.2"/><path d="M5 21c.5-4.2 3.3-7 7-7s6.5 2.8 7 7"/><path d="M8.5 5.6C9.3 3.9 10.6 3 12 3s2.7.9 3.5 2.6"/></svg></span>
    <div class="jk-main">
      <div class="jk-name"><b>${c(e.jockey)}</b>${o?`<span class="tag-chg">乗り替わり</span><small>前走 ${c(e.past[0].jockey)}</small>`:""}</div>
      ${s?`<small>${s}</small>`:""}
    </div>
    <div class="jk-links">${e.jockeyId?pe(`https://db.netkeiba.com/jockey/${encodeURIComponent(e.jockeyId)}/`,"騎手の成績"):""}${te(`${je(e.jockey)} 騎手`,"騎手の映像")}</div>
  </div>`}function Fe(e){return`<div class="pr-links">${e.horseId?`${pe(oe.horse(e.horseId),"全成績・プロフィール")}${pe(oe.pedigree(e.horseId),"血統")}`:pe(oe.search,"netkeiba で馬を探す")}${e.name?te(`${e.name} 競馬`,"この馬の映像"):""}</div>`}function Wt(e,t){return e!=null&&e.length?`<div class="hr-past">${Ue(t)}${e.map((a,n)=>{var s,o;return`
    <div class="pr">
      <span class="pr-rank ${st(a)}"><b>${c(a.rankText||"-")}</b>${a.rank?"<small>着</small>":""}</span>
      <div class="pr-body">
        <div class="pr-l1"><span class="pr-when">${n===0?"前走":`${n+1}走前`}</span>${a.raceId?`<a class="one race-link" href="${c(oe.race(a.raceId))}" target="_blank" rel="noopener">${c(a.race)}</a>`:`<b class="one">${c(a.race)}</b>`}${a.grade?re(a.grade):""}${a.date?te(ot({date:a.date,venue:a.venue,name:a.race,raceNo:a.raceId?Number(a.raceId.slice(-2)):null}),"映像","sm"):""}</div>
        <div class="pr-meta">${[`${Dt(a.date)} ${c(a.venue)}`,c(a.course),a.baba&&c(a.baba),`${(s=a.headcount)!=null?s:"-"}頭${(o=a.umaban)!=null?o:"-"}番`,a.ninki&&`<b>${a.ninki}人気</b>`,c(`${a.jockey}${a.weight?` ${a.weight}`:""}`)].filter(Boolean).map(i=>`<span>${i}</span>`).join("")}</div>
        <div class="pr-meta">${[a.time&&`<b>${c(a.time)}</b>`,a.last3f&&`上がり<b>${c(a.last3f)}</b>`,a.passage&&`通過 ${c(a.passage)}`,a.bodyWeight&&c(a.bodyWeight),a.winner&&`${a.rank===1?"2着":"1着"} ${c(a.winner)}${a.margin?`（${c(a.margin)}）`:""}`].filter(Boolean).map(i=>`<span>${i}</span>`).join("")}</div>
      </div>
    </div>`}).join("")}${Fe(t)}</div>`:`<div class="hr-past">${Ue(t)}<p class="muted small">近走のデータがありません（初出走、またはまだ取得していません）。</p>${Fe(t)}</div>`}var he={"◎":"m1","○":"m2","▲":"m3","△":"m4","☆":"m5","✓":"m6"},le=e=>e?`<span class="mk ${he[e]||""}">${e}</span>`:"";function Gt(e){return e?U.filter(t=>e[t]).map(t=>`<span class="sm">${le(t)}<b>${e[t]}</b></span>`).join(""):""}var Jt={tansho:"1着",fukusho:"3着以内",wakuren:"1・2着の枠",umaren:"1・2着",wide:"3着内に2頭",umatan:"1着→2着",sanrenpuku:"1〜3着",sanrentan:"1→2→3着"},xe=e=>e>=1e5?`${Math.round(e/1e4).toLocaleString("ja-JP")}万円`:e>=1e4?`${(Math.round(e/1e3)/10).toFixed(1)}万円`:`${e.toLocaleString("ja-JP")}円`;function rt(e,t){let a=Ke(e,t);return a?{...a,text:a.hitMin===a.hitMax?`約${xe(a.hitMin)}`:`約${xe(a.hitMin)}〜${xe(a.hitMax)}`}:null}function Pe(e){let t=_[e.type],a=n=>n.join(",");return e.mode==="box"?`BOX ${a(e.cols[0]||[])}`:e.kind==="nagashi"?`軸${e.cols.slice(0,e.axis||1).map(n=>n[0]).join(t.ordered?"→":",")} → ${a(e.cols.at(-1)||[])}`:e.cols.every(n=>n.length===1)?e.cols.map(n=>n[0]).join(t.ordered?"→":"-"):e.cols.map(a).join(" / ")}function Ce(e,t){var o,i,p;if((o=_[e.type])!=null&&o.frame)return"";let a=y=>{var u;return`${y}${((u=t.find(S=>S.umaban===y))==null?void 0:u.name)||""}`};if(e.kind==="nagashi"){let u=`軸 ${e.cols.slice(0,e.axis||1).map(S=>a(S[0])).join((i=_[e.type])!=null&&i.ordered?"→":"・")} → 相手 ${(e.cols.at(-1)||[]).map(a).join("・")}`;return u.length>120?`${u.slice(0,120)}…`:u}let s=e.cols.map(y=>y.map(a).join("・")).join((p=_[e.type])!=null&&p.ordered&&e.mode!=="box"?" → ":" ／ ");return s.length>120?`${s.slice(0,120)}…`:s}function Ie(e,t,a){var l,r,m;let{race:n,markSummary:s}=e,o=n.entries||[],i=document.getElementById("pane"),p=k.info.uniqueMarks,y=(l=k.openPast||(k.openPast={}))[r=n.id]||(l[r]=new Set),u=k.entrySort||"umaban",S=ge(o),T=[...o].sort((d,f)=>{var g,M;return u==="ninki"?d.scratched-f.scratched||(d.ninki||99)-(f.ninki||99):((g=d.umaban)!=null?g:99)-((M=f.umaban)!=null?M:99)}),w=Math.max(...o.filter(d=>d.odds>0).map(d=>1/d.odds),0),$=d=>d.odds>0&&w?Math.max(4,Math.round(100/d.odds/(100*w)*100)):0,v=T.map(d=>{var A,B,P;let f=ye(d),g=Gt(s[f]),M=d.ninki&&d.ninki<=3?`pop pop${d.ninki}`:"pop";return`
    <div class="hr ${d.scratched?"scratched":""} ${t.marks[f]?"marked":""} ${y.has(f)?"open":""}" data-row="${c(f)}" tabindex="0" role="button" aria-expanded="${y.has(f)}" aria-label="${c(d.name)}の近走を${y.has(f)?"閉じる":"見る"}">
      ${d.umaban!=null?`<div class="hr-num w${d.waku}"><span class="hr-waku">${(A=d.waku)!=null?A:""}枠</span><b>${d.umaban}</b></div>`:'<div class="hr-num w0 tbd"><span class="hr-waku">枠順</span><b>未定</b></div>'}
      <div class="hr-main">
        <div class="hr-name"><span class="one">${c(d.name)}</span>${d.scratched?'<span class="tag-x">取消</span>':""}</div>
        <div class="hr-sub one">${c(d.sexAge)}・${(B=d.weight)!=null?B:"-"}kg・<b>${c(d.jockey)}</b>${lt(d)?'<span class="tag-chg sm" title="前走と騎手が違う">替</span>':""}<span class="hide-sm">・${c(d.trainer)}・${c(d.bodyWeight||"")}</span></div>
        <div class="hr-foot">${Ot(d.past)}${g?`<span class="summary-marks">${g}</span>`:""}</div>
      </div>
      ${!S&&d.odds==null?"":`<div class="hr-odds"><b>${(P=d.odds)!=null?P:"-"}</b><span class="${M}">${d.ninki?`${d.ninki}人気`:"—"}</span><span class="bar"><i style="width:${$(d)}%"></i></span></div>`}
      <button class="mark-btn ${he[t.marks[f]]||""}" data-key="${c(f)}" ${a||d.scratched?"disabled":""} aria-label="${c(d.name)}の印">${t.marks[f]||""}</button>
    </div>
    ${y.has(f)?Wt(d.past,d):""}`}).join("");i.innerHTML=`
    ${o.length?`<div class="card entry-card ${S?"":"predraw"}">
      <div class="entry-head">
        <div><b>${S?"出走":"出走予定"} ${o.filter(d=>!d.scratched).length}頭</b>${n.oddsKind==="yoso"&&o.some(d=>d.odds)?'<span class="tag-yoso" title="発売前のnetkeibaの予想オッズ">予想オッズ</span>':""}<span class="legend">${U.map(le).join("")}</span></div>
        <div class="seg" role="group" aria-label="並び順">
          <button data-sort="umaban" class="${u==="umaban"?"on":""}">馬番順</button>
          <button data-sort="ninki" class="${u==="ninki"?"on":""}">人気順</button>
        </div>
      </div>
      ${S?"":`<div class="predraw-note"><b>枠順が決まる前の出走予定馬です</b>印はもう付けられます。枠順が決まると、付けた印はそのまま馬番に引き継がれます。買い目は枠順確定後に作れます。${n.entrySource==="jra"?`<span class="src-note">JRA公式「特別レース登録馬」より${n.entryNote?`（${c(n.entryNote)}）`:""}。登録馬は出走できる頭数より多いことがあり、騎手は出馬表が出てから入ります。</span>`:""}</div>`}
      <div class="hr-list">${v}</div>
      <p class="hint">右の丸をタップすると印が ${U.join("→")}→なし と変わります（${p.join("")}は1頭ずつ）。馬の行をタップすると近5走が開きます。バーは単勝オッズから見た人気の強さです。<button type="button" class="help-link inline" data-help="marks">印の意味</button></p>
    </div>`:""}
    <div class="card">
      <h2>🎫 買い目</h2>
      <ul class="ticket-list" id="tickets"></ul>
      ${a?"":'<div id="builder"></div>'}
      <label class="field"><span>見解・コメント</span><textarea id="comment" maxlength="1000" ${a?"disabled":""} placeholder="狙い、展開予想など">${c(t.comment)}</textarea></label>
      ${a?'<p class="muted small">発走時刻を過ぎたので変更できません。</p>':'<p class="muted small t-total" id="grand"></p>'}
    </div>
    ${a?"":`<div class="save-dock" id="save-dock">
      <div class="sd-info"><b id="sd-state"></b><small id="sd-sum"></small></div>
      <button class="btn primary big" id="save">予想を保存</button>
    </div>`}`;function j(){var A;let d=document.getElementById("sd-state");if(!d)return;let f=Object.keys(t.marks).length,g=t.tickets.reduce((B,P)=>B+Q(P).length,0),M=t.tickets.reduce((B,P)=>B+Q(P).length*P.amount,0);d.textContent=k.dirty?"● 未保存の変更があります":k.savedOnce?"✓ 保存済み":"まだ保存していません",d.className=k.dirty?"dirty":k.savedOnce?"saved":"",document.getElementById("sd-sum").textContent=`印 ${f}頭${g?`・買い目 ${g}点 ${R(M)}`:""}・コメント${(((A=document.getElementById("comment"))==null?void 0:A.value)||t.comment).trim()?"あり":"なし"}`}function I(){k.dirty=!0,j()}i.querySelectorAll(".hr[data-row]").forEach(d=>{let f=g=>{var B,P;if(g.target.closest(".mark-btn"))return;let M=d.dataset.row;y.has(M)?y.delete(M):y.add(M),t.comment=(P=(B=document.getElementById("comment"))==null?void 0:B.value)!=null?P:t.comment;let A=window.scrollY;Ie(e,t,a),window.scrollTo(0,A)};d.addEventListener("click",f),d.addEventListener("keydown",g=>{(g.key==="Enter"||g.key===" ")&&g.target===d&&(g.preventDefault(),f(g))})}),i.querySelectorAll("[data-sort]").forEach(d=>{d.onclick=()=>{var f,g;t.comment=(g=(f=document.getElementById("comment"))==null?void 0:f.value)!=null?g:t.comment,k.entrySort=d.dataset.sort,Ie(e,t,a)}}),i.querySelectorAll(".mark-btn").forEach(d=>{d.onclick=()=>{var M;let f=d.dataset.key;I();let g=U.indexOf(t.marks[f]);for(;;){g++;let A=U[g];if(!A){delete t.marks[f];break}if(!(p.includes(A)&&Object.entries(t.marks).some(([P,z])=>z===A&&P!==f))){t.marks[f]=A;break}}d.textContent=t.marks[f]||"",d.className=`mark-btn ${he[t.marks[f]]||""}`,(M=d.closest(".hr"))==null||M.classList.toggle("marked",!!t.marks[f]),h()}});let E=()=>{let d=document.getElementById("tickets");d.innerHTML=t.tickets.length?t.tickets.map((M,A)=>{let B=Q(M).length;return`<li><span class="bt bt-${M.type}">${_[M.type].label}</span>
        <div class="t-main"><b class="one">${c(Pe(M))}</b><div class="t-names">${c(Ce(M,o))}</div></div>
        <span class="t-side"><span class="num">${B}点×${M.amount}円</span></span>
        ${a?"":`<button class="icon-btn" data-del="${A}" aria-label="削除">×</button>`}
        ${(()=>{let P=rt(M,o);return P?`<div class="t-est" title="当たったときの払戻の目安"><span>当たれば</span><b>${P.text}</b></div>`:""})()}</li>`}).join(""):'<li class="empty">まだ買い目がありません。下で券種と馬を選んで追加してください。</li>',d.querySelectorAll("[data-del]").forEach(M=>{M.onclick=()=>{I(),t.tickets.splice(Number(M.dataset.del),1),E()}});let f=t.tickets.reduce((M,A)=>M+Q(A).length*A.amount,0),g=document.getElementById("grand");g&&(g.innerHTML=t.tickets.length?`買い目の合計 <b>${R(f)}</b>`:""),j()};function h(){let d=document.getElementById("builder");d&&(d.innerHTML=`<button class="btn accent big add-open" id="open-wizard" ${S?"":"disabled"}>＋ 買い目を追加</button>
      ${o.length&&!S?'<p class="muted small center">買い目は枠順が決まってから作れます</p>':""}`,d.querySelector("#open-wizard").onclick=()=>Ft(o,t,f=>{I(),t.tickets.push(f),E(),C("買い目に追加しました（下の「予想を保存」で保存されます）")},n.oddsKind))}E(),h(),(m=document.getElementById("comment"))==null||m.addEventListener("input",()=>I());let b=document.getElementById("save");b&&(b.onclick=async()=>{t.comment=document.getElementById("comment").value;let d=q;try{await X(b,()=>ae("予想を保存しています…",()=>K(`/api/races/${n.id}/prediction`,{method:"PUT",body:t}),"予想を保存しました")),k.dirty=!1,k.savedOnce=!0,j(),d===q&&F.go(`#/r/${n.id}/all`)}catch(f){C(f.message)}})}var Ut={normal:{label:"通常",hint:"1頭ずつ選ぶ"},nagashi:{label:"ながし",hint:"軸から相手へ"},box:{label:"ボックス",hint:"選んだ馬の全組み合わせ"},formation:{label:"フォーメーション",hint:"着順ごとに複数選ぶ"}};function Ft(e,t,a,n){let s={step:0,type:null,method:null,sel:{p0:[],p1:[],p2:[],axis:[],partners:[],box:[]},amount:100},o=document.createElement("div");o.className="sheet-back",o.innerHTML='<div class="sheet" role="dialog" aria-modal="true" aria-label="買い目を追加"></div>',document.body.appendChild(o),document.body.classList.add("lock");let i=o.firstElementChild,p=()=>{o.remove(),document.body.classList.remove("lock"),document.removeEventListener("keydown",y)},y=h=>{h.key==="Escape"&&p()};document.addEventListener("keydown",y),o.addEventListener("click",h=>{h.target===o&&p()});let u=()=>_[s.type],S=h=>u().ordered?`${h+1}着`:`${h+1}頭目`,T=()=>u().picks===3&&!u().ordered?2:1;function w(){let h=[{id:"type",label:"券種"}];if(!s.type)return[...h,{id:"dummy",label:"馬"},{id:"amount",label:"金額"}];let b=u().picks;if(b===1)h.push({id:"p0",label:"馬",multi:!0});else{if(h.push({id:"method",label:"方式"}),s.method==="normal")for(let l=0;l<b;l++)h.push({id:`p${l}`,label:S(l),multi:!1});if(s.method==="formation")for(let l=0;l<b;l++)h.push({id:`p${l}`,label:S(l),multi:!0});s.method==="nagashi"&&h.push({id:"axis",label:u().ordered?"1着(軸)":"軸",multi:T()>1,max:T()},{id:"partners",label:"相手",multi:!0}),s.method==="box"&&h.push({id:"box",label:"馬",multi:!0}),s.method||h.push({id:"dummy",label:"馬"})}return h.push({id:"amount",label:"金額"}),h}function $(){if(!s.type)return null;let h=u().picks,b=s.sel,l;if(h===1)l={mode:"form",cols:[b.p0]};else if(s.method==="box")l={mode:"box",kind:"box",cols:[b.box]};else if(s.method==="nagashi"){let m=b.axis,d=h===2?[[m[0]],b.partners]:m.length===2?[[m[0]],[m[1]],b.partners]:[[m[0]],b.partners,b.partners];l={mode:"form",kind:"nagashi",axis:m.length,cols:d}}else if(s.method)l={mode:"form",kind:s.method,cols:[b.p0,b.p1,b.p2].slice(0,h)};else return null;if(l.cols.some(m=>!m.length||m.includes(void 0)))return{...l,type:s.type,amount:s.amount,points:0};let r={...l,type:s.type,amount:s.amount,cols:l.cols.map(m=>[...m].sort((d,f)=>d-f))};return s.method==="normal"&&(r.cols=l.cols.map(m=>[...m])),{...r,points:Q(r).length}}function v(){return u().frame?[...new Set(e.map(h=>h.waku))].filter(Boolean).sort((h,b)=>h-b).map(h=>({n:h,waku:h,label:h,name:`${h}枠`,sub:e.filter(b=>b.waku===h).map(b=>`${b.umaban}${b.name}`).join("・")})):e.filter(h=>!h.scratched).map(h=>({n:h.umaban,waku:h.waku,label:h.umaban,name:h.name,sub:`${h.sexAge} ${h.jockey}`,odds:h.odds,ninki:h.ninki,mark:t.marks[h.umaban]}))}function j(h){return s.method==="normal"?["p0","p1","p2"].filter(b=>b!==h).flatMap(b=>s.sel[b]):h==="partners"?s.sel.axis:[]}function I(h){var b;return h.id==="type"?!!s.type:h.id==="method"?!!s.method:h.id==="box"?s.sel.box.length>=(u().frame?1:u().picks):h.id==="amount"?(((b=$())==null?void 0:b.points)||0)>0:s.sel[h.id]?s.sel[h.id].length>0:!1}function E(){var P,z,ne,N,W;let h=w(),b=h[s.step],l=$(),r=(l==null?void 0:l.points)||0,m="";if(b.id==="type")m=`<p class="w-q">どの券種を買いますか？</p>
        <div class="bet-types big">${Object.entries(_).map(([x,L])=>`
          <button data-type="${x}" class="bt-tile bt-${x} ${s.type===x?"on":""}" aria-pressed="${s.type===x}"><b>${L.label}</b><small>${Jt[x]}</small></button>`).join("")}</div>
        <button type="button" class="help-link" data-help="bets">？ 券種のちがい</button>`;else if(b.id==="method"){let x=Object.entries(Ut);m=`<p class="w-q">${u().label}の買い方を選んでください</p>
        <div class="methods">${x.map(([L,H])=>`<button data-method="${L}" class="method ${s.method===L?"on":""}" aria-pressed="${s.method===L}">
          <b>${H.label}</b><small>${L==="nagashi"?u().ordered?"1着を軸に相手へ":`軸${T()>1?"1〜2頭":"1頭"}から相手へ`:H.hint}</small></button>`).join("")}</div>
        <button type="button" class="help-link" data-help="ways">？ 買い方のちがい</button>`}else if(b.id==="amount"){let x=Ce(l,e);m=`<p class="w-q">1点あたりの金額</p>
        <div class="amount-big">
          <button data-step="-100" aria-label="100円減らす">−</button>
          <label><input type="number" id="w-amount" min="100" step="100" value="${s.amount}" inputmode="numeric"><span>円</span></label>
          <button data-step="100" aria-label="100円増やす">＋</button>
        </div>
        <div class="quick">${[100,200,500,1e3,3e3,5e3].map(L=>`<button class="chip ${s.amount===L?"on":""}" data-amt="${L}">${L.toLocaleString()}円</button>`).join("")}</div>
        <div class="w-summary">
          <div><span class="bt bt-${s.type}">${u().label}</span><b>${c(Pe(l))}</b></div>
          ${x?`<div class="t-names">${c(x)}</div>`:""}
          <div class="w-total"><span>${r}点 × ${s.amount.toLocaleString()}円</span><b>${R(r*s.amount)}</b></div>
          ${(()=>{let L=l&&r?rt(l,e):null;if(!L)return"";let H=L.hitProb*100;return`<div class="w-est"><span>当たったら</span><b>${L.text}</b></div>
              <div class="w-est-sub">${n==="yoso"?"予想オッズ":"単勝オッズ"}からの目安です（実際の払戻とは違います）。当たる見込み ${H>=10?Math.round(H):H.toFixed(1)}%${L.hitMax<r*s.amount?'・<b class="minus">当たっても買った金額を下回る組み合わせがあります</b>':""}</div>`})()}
        </div>`}else{let x=s.sel[b.id],L=j(b.id),H=v().filter(D=>D.mark&&!L.includes(D.n));m=`<div class="w-qrow"><p class="w-q">${b.id==="axis"?`軸にする馬を選んでください${b.max>1?"（1〜2頭）":""}`:b.id==="partners"?"相手の馬を選んでください（複数可）":b.id==="box"?`ボックスにする${u().frame?"枠":"馬"}を選んでください（${u().frame?1:u().picks}頭以上）`:`${b.label}の${u().frame?"枠":"馬"}を選んでください${b.multi?"（複数可）":""}`}</p>
          ${b.multi&&H.length?'<button class="btn small" id="w-marks">印の馬</button>':""}
          ${b.multi&&b.id!=="axis"?`<button class="btn small" id="w-all">${x.length?"解除":"全部"}</button>`:""}</div>
        <div class="pick-list">${v().map(D=>{let Oe=x.includes(D.n),bt=L.includes(D.n);return`<button class="pick-row ${Oe?"on":""}" data-n="${D.n}" ${bt?"disabled":""} aria-pressed="${Oe}">
            <span class="uma w${D.waku}">${D.label}</span>
            <span class="pr-main"><span class="pr-name">${D.mark?le(D.mark):""}${c(D.name)}</span><span class="pr-sub">${c(D.sub)}</span></span>
            ${D.odds!=null?`<span class="pr-odds"><b>${D.odds}</b><small>${D.ninki?`${D.ninki}人気`:""}</small></span>`:""}
            <span class="pr-check ${b.multi?"":"radio"}"></span>
          </button>`}).join("")}</div>`}let d=s.step===h.length-1,g=i.dataset.step===`${s.step}:${b.id}`&&(z=(P=i.querySelector(".sheet-body"))==null?void 0:P.scrollTop)!=null?z:0;i.dataset.step=`${s.step}:${b.id}`,i.innerHTML=`
      <div class="sheet-head">
        <button class="icon-btn" id="w-close" aria-label="閉じる">×</button>
        <b>買い目を追加</b>
        <span class="w-pts">${s.type&&b.id!=="type"?`${u().label} ${r}点`:""}</span>
      </div>
      <ol class="w-steps">${h.map((x,L)=>`<li class="${L===s.step?"now":L<s.step?"done":""}">${c(x.label)}</li>`).join("")}</ol>
      <div class="sheet-body">${m}</div>
      <div class="sheet-foot">
        <button class="btn" id="w-back">${s.step===0?"やめる":"← 戻る"}</button>
        <button class="btn ${d?"accent":"primary"} grow" id="w-next" ${I(b)?"":"disabled"}>${d?`買い目に追加（${R(r*s.amount)}）`:"次へ →"}</button>
      </div>`,i.querySelector(".sheet-body").scrollTop=g;let M=x=>{s.step+=x,E()};i.querySelector("#w-close").onclick=p,i.querySelector("#w-back").onclick=()=>s.step===0?p():M(-1),i.querySelector("#w-next").onclick=()=>{if(!d)return M(1);let x=$();delete x.points,a(x),p()},i.querySelectorAll("[data-type]").forEach(x=>{x.onclick=()=>{s.type!==x.dataset.type&&(s.type=x.dataset.type,s.method=_[s.type].picks===1?null:s.method,Object.keys(s.sel).forEach(L=>{s.sel[L]=[]})),E()}}),i.querySelectorAll("[data-method]").forEach(x=>{x.onclick=()=>{s.method!==x.dataset.method&&(s.method=x.dataset.method,Object.keys(s.sel).forEach(L=>{s.sel[L]=[]})),E()}}),i.querySelectorAll(".pick-row").forEach(x=>{x.onclick=()=>{let L=Number(x.dataset.n),H=s.sel[b.id],ce=H.indexOf(L);b.multi?ce>=0?H.splice(ce,1):(!b.max||H.length<b.max||H.shift(),H.push(L)):s.sel[b.id]=ce>=0?[]:[L],E()}});let A=b.id?j(b.id):[];(ne=i.querySelector("#w-marks"))==null||ne.addEventListener("click",()=>{s.sel[b.id]=v().filter(x=>x.mark&&!A.includes(x.n)).map(x=>x.n),E()}),(N=i.querySelector("#w-all"))==null||N.addEventListener("click",()=>{s.sel[b.id]=s.sel[b.id].length?[]:v().filter(x=>!A.includes(x.n)).map(x=>x.n),E()});let B=x=>{s.amount=Math.min(1e5,Math.max(100,Math.round(Number(x)/100)*100||100)),E()};(W=i.querySelector("#w-amount"))==null||W.addEventListener("change",x=>B(x.target.value)),i.querySelectorAll("[data-step]").forEach(x=>{x.onclick=()=>B(s.amount+Number(x.dataset.step))}),i.querySelectorAll("[data-amt]").forEach(x=>{x.onclick=()=>B(x.dataset.amt)})}E()}var Yt={"◎":5,"○":4,"▲":3,"△":2,"☆":1,"✓":1},Ye=["#ffd23f","#3fa9f5","#ff4f8b","#12b76a","#9b6bff","#ff9f1c"],Vt=["#ffd23f","#3fa9f5","#ff4f8b","#12b76a","#9b6bff","#ff9f1c","#00b8d9","#e8590c","#495057"],ee=(e="")=>{if(e&&typeof e=="object"){if(e.color)return e.color;e=e.id||e.userId||""}return Ye[[...String(e)].reduce((t,a)=>t+a.charCodeAt(0),0)%Ye.length]};function zt(e){var E,h,b;let{race:t}=e,a=l=>{var r;return(r=t.entries)==null?void 0:r.find(m=>ye(m)===String(l))},n=l=>{var r,m,d;return(d=(m=(r=t.result)==null?void 0:r.order)==null?void 0:m.find(f=>f.umaban===Number(l)))==null?void 0:d.rank},s=l=>{let r=n(l);return r?`<em class="rank r${Math.min(r,4)}">${r}着</em>`:""},o=l=>{var m;let r=a(l);return(r==null?void 0:r.umaban)!=null?`<span class="uma w${(m=r.waku)!=null?m:""}">${r.umaban}</span>`:'<span class="uma w0 tbd">未</span>'},i=document.getElementById("pane"),p=e.predictions.some(l=>l.settled),y=[...e.predictions].sort((l,r)=>{var m,d;return(p?r.ret-r.invest-(l.ret-l.invest):0)||(((m=l.user)==null?void 0:m.id)===k.me.id?-1:((d=r.user)==null?void 0:d.id)===k.me.id?1:0)||String(r.updatedAt).localeCompare(String(l.updatedAt))}),u={};for(let l of e.predictions)for(let[r,m]of Object.entries(l.marks||{}))u[r]||(u[r]={n:r,pt:0,marks:[]}),u[r].pt+=Yt[m]||0,u[r].marks.push({m,who:((E=l.user)==null?void 0:E.name)||""});let S=Object.values(u).sort((l,r)=>r.pt-l.pt).slice(0,5),T=((h=S[0])==null?void 0:h.pt)||1,w=e.predictions.reduce((l,r)=>l+(r.invest||0),0),$=e.predictions.reduce((l,r)=>l+(r.ret||0),0),v=e.predictions.filter(l=>l.settled&&l.ret>0).length,j=S.length?`
    <section class="card consensus">
      <div class="cs-head"><h2>みんなの評価</h2>
        <span class="cs-stats">${e.predictions.length}人${p?`・的中${v}人・払戻計 ${R($)}`:w?`・購入計 ${R(w)}`:""}</span></div>
      <ol class="cs-list">${S.map((l,r)=>{var m;return`
        <li class="${r===0?"first":""}">
          <span class="cs-no">${r+1}</span>
          ${o(l.n)}
          <span class="cs-main">
            <span class="cs-name"><b class="one">${c(((m=a(l.n))==null?void 0:m.name)||"")}</b>${s(l.n)}</span>
            <span class="cs-bar"><i style="width:${Math.round(l.pt/T*100)}%"></i></span>
          </span>
          <span class="cs-marks">${l.marks.sort((d,f)=>U.indexOf(d.m)-U.indexOf(f.m)).map(d=>`<span title="${c(d.who)}">${le(d.m)}</span>`).join("")}</span>
          <b class="cs-pt">${l.pt}<small>pt</small></b>
        </li>`}).join("")}</ol>
      <p class="hint">◎5・○4・▲3・△2・☆✓1 で合計した点数です。</p>
    </section>`:"",I=y.map(l=>{var M,A,B,P,z,ne;let r=Object.entries(l.marks||{}).sort((N,W)=>U.indexOf(N[1])-U.indexOf(W[1])),m=l.settled?l.ret-l.invest:null,d=((M=l.user)==null?void 0:M.id)===k.me.id,f=l.settled&&l.ret>0,g=Math.max(0,...l.tickets.flatMap(N=>(N.hits||[]).map(W=>W.pay)));return`<article class="card member ${d?"mine":""} ${f?"hit":""}">
      <header class="m-head">
        <a class="m-avatar" href="#/u/${(A=l.user)==null?void 0:A.id}" style="background:${ee(l.user)}" aria-label="${c((B=l.user)==null?void 0:B.name)}さんのページ">${c((((P=l.user)==null?void 0:P.name)||"?").slice(0,1))}</a>
        <span class="m-who"><b class="one"><a class="who-link" href="#/u/${(z=l.user)==null?void 0:z.id}">${c((ne=l.user)==null?void 0:ne.name)}</a>${d?'<span class="you">あなた</span>':""}</b><small>${$e(l.updatedAt)} 更新</small></span>
        ${f?`<span class="stamp ${ie(g)}">的中</span>`:""}
        <span class="m-money">${l.settled&&l.tickets.length?`<b class="${m>0?"plus":m<0?"minus":""}">${m>0?"+":""}${R(m)}</b><small>払戻 ${R(l.ret)} / ${R(l.invest)}</small>`:l.tickets.length?`<b>${R(l.invest)}</b><small>${l.tickets.reduce((N,W)=>N+(W.points||0),0)}点</small>`:"<small>買い目なし</small>"}</span>
      </header>
      ${r.length?`<ul class="m-marks">${r.map(([N,W])=>{var x;return`<li>${le(W)}${o(N)}<span class="one">${c(((x=a(N))==null?void 0:x.name)||"")}</span>${s(N)}</li>`}).join("")}</ul>`:""}
      ${l.tickets.length?`<ul class="ticket-list">${l.tickets.map(N=>`<li class="${N.ret>0?"hit":""}"><span class="bt bt-${N.type}">${_[N.type].label}</span>
        <div class="t-main"><b class="one">${c(Pe(N))}</b><div class="t-names">${c(Ce(N,t.entries||[]))}</div></div>
        <span class="t-side"><span class="num">${N.points}点×${N.amount}円</span>${N.ret>0?`<span class="pay ${ie(Math.max(...N.hits.map(W=>W.pay)))}">${R(N.ret)}</span>`:""}</span></li>`).join("")}</ul>`:""}
      ${l.comment?`<blockquote class="m-comment">${c(l.comment)}</blockquote>`:""}
    </article>`}).join("");i.innerHTML=`
    ${e.hiddenCount?`<div class="locked"><span class="lock-ico" aria-hidden="true"></span><div><b>あと${e.hiddenCount}人の予想は非公開</b><small>自分の予想を保存するか、発走時刻になると見られます。</small></div>
      ${e.started?"":'<button class="btn primary small" id="go-card">予想する</button>'}</div>`:""}
    ${j}
    ${I||'<div class="card muted">まだ見られる予想がありません。</div>'}`,(b=i.querySelector("#go-card"))==null||b.addEventListener("click",()=>document.querySelector('#tabs [data-tab="card"]').click())}var Qt={tansho:"単勝",fukusho:"複勝",wakuren:"枠連",umaren:"馬連",wide:"ワイド",umatan:"馬単",sanrenpuku:"3連複",sanrentan:"3連単"};function Zt(e){let t=e.race.result,a=document.getElementById("pane"),n=o=>o==="umatan"||o==="sanrentan",s=o=>{var i,p,y;return((i=t.order.find(u=>u.umaban===o))==null?void 0:i.waku)||((y=(p=e.race.entries)==null?void 0:p.find(u=>u.umaban===o))==null?void 0:y.waku)||""};a.innerHTML=`
    <div class="card table-scroll"><h2>着順</h2>
      <table class="list"><thead><tr><th>着</th><th>番</th><th>馬名</th><th class="hide-sm">騎手</th><th>タイム</th><th class="hide-sm">着差</th><th>人気</th><th style="text-align:right">単勝</th></tr></thead>
      <tbody>${t.order.map(o=>{var i,p;return`<tr><td><em class="rank r${Math.min(o.rank||4,4)}">${c(o.rankText||o.rank)}</em></td><td><span class="uma w${o.waku}">${o.umaban}</span></td><td class="horse">${(()=>{var u,S;let y=(S=(u=e.race.entries)==null?void 0:u.find(T=>T.umaban===o.umaban))==null?void 0:S.horseId;return y?`<a class="horse-link" href="${c(oe.horse(y))}" target="_blank" rel="noopener">${c(o.name)}</a>`:c(o.name)})()}</td>
        <td class="hide-sm small">${c(o.jockey||"")}</td><td class="num small">${c(o.time||"")}</td><td class="hide-sm small">${c(o.margin||"")}</td>
        <td class="num">${(i=o.ninki)!=null?i:""}</td><td class="num" style="text-align:right">${(p=o.odds)!=null?p:""}</td></tr>`}).join("")}</tbody></table>
    </div>
    ${Object.keys(t.payouts||{}).length?`<div class="card"><h2>払戻</h2>
      <div class="payouts">${Object.entries(t.payouts).map(([o,i])=>`
        <div class="pay-row bt-${o} ${i.some(p=>p.pay>=1e4)?"is-man":""}">
          <span class="bt">${Qt[o]}</span>
          <div class="pay-list">${i.map(p=>`<div class="pay-item">
            <span class="combo">${p.combo.map(y=>`<span class="uma w${o==="wakuren"?y:s(y)}">${y}</span>`).join(`<i>${n(o)?"→":"-"}</i>`)}</span>
            <span class="pay-amt">${Qe(p.pay)}</span>
            <span class="muted small">${p.ninki?`${p.ninki}人気`:""}</span></div>`).join("")}</div>
        </div>`).join("")}</div>
      <p class="hint pay-legend"><span class="pay p2">1,000円〜</span><span class="pay p3">5,000円〜</span><span class="pay p4">10,000円〜（万馬券）</span></p>
    </div>`:'<div class="notice">払戻はまだ確定していません。</div>'}`}var Xt=["パドック","返し馬","馬場","オッズ","感想"];function ea(e){var b,l,r;let t=document.getElementById("pane"),{race:a}=e,n=k.me.id,s=a.postAt?Date.parse(a.postAt):null,o=[...e.comments].sort((m,d)=>String(m.createdAt).localeCompare(String(d.createdAt))),i=(m,d)=>new Date(m).toLocaleString("ja-JP",{timeZone:"Asia/Tokyo",...d}),p=m=>i(m,{hour:"numeric",minute:"2-digit"}),y=m=>i(m,{month:"numeric",day:"numeric",weekday:"short"}),u="",S=null,T=null,w=!1;for(let m of o){let d=Date.parse(m.createdAt),f=y(m.createdAt);f!==T&&(u+=`<li class="tk-sep"><span>${f}</span></li>`,T=f,S=null),s&&!w&&d>=s&&(u+='<li class="tk-sep post"><span>発走</span></li>',w=!0,S=null);let g=m.userId===n,M=S===m.userId,A=/^【(.+?)】\s*/.exec(m.text),B=A?m.text.slice(A[0].length):m.text;u+=`<li class="tk ${g?"mine":""} ${M?"cont":""}">
      ${g?"":`<a class="tk-av" href="#/u/${m.userId}" style="background:${ee(m.user||m.userId)}" aria-label="${c((b=m.user)==null?void 0:b.name)}さんのページ">${M?"":c((((l=m.user)==null?void 0:l.name)||"?").slice(0,1))}</a>`}
      <div class="tk-body">
        ${M||g?"":`<b class="tk-name">${c((r=m.user)==null?void 0:r.name)}</b>`}
        <div class="tk-row">
          <div class="tk-bubble" ${g||k.me.isAdmin?"data-can-del":""}>${A?`<span class="tk-tag">${c(A[1])}</span>`:""}${c(B)}</div>
          <span class="tk-meta">${g||k.me.isAdmin?`<button class="tk-del" data-del="${m.id}" aria-label="このコメントを削除"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12"/></svg></button>`:""}<time>${p(m.createdAt)}</time></span>
        </div>
      </div>
    </li>`,S=m.userId}t.innerHTML=`<div class="card talk">
    ${o.length?`<ul class="tk-list">${u}</ul>`:'<div class="tk-empty"><span class="tk-empty-ico" aria-hidden="true"></span><b>まだコメントがありません</b><small>パドックの気配や馬場のこと、気軽にどうぞ</small></div>'}
    <form id="cform" class="tk-form">
      <div class="tk-tags">${Xt.map(m=>`<button type="button" data-tag="${m}">${m}</button>`).join("")}</div>
      <div class="tk-input">
        <span class="tk-tag-sel" hidden></span>
        <textarea name="text" maxlength="500" rows="1" placeholder="コメントを書く" required></textarea>
        <button class="tk-send" aria-label="送信" disabled><svg viewBox="0 0 24 24" width="20" height="20"><path d="M3 20.5 21 12 3 3.5l2.5 7L15 12l-9.5 1.5z" fill="currentColor"/></svg></button>
      </div>
    </form>
  </div>`;let $=document.getElementById("cform"),v=$.text,j=$.querySelector(".tk-send"),I=$.querySelector(".tk-tag-sel"),E="",h=()=>{v.style.height="auto",v.style.height=`${Math.min(v.scrollHeight,140)}px`,j.disabled=!v.value.trim()};v.addEventListener("input",h),$.querySelectorAll("[data-tag]").forEach(m=>m.addEventListener("click",()=>{E=E===m.dataset.tag?"":m.dataset.tag,$.querySelectorAll("[data-tag]").forEach(d=>d.classList.toggle("on",d.dataset.tag===E)),I.hidden=!E,I.textContent=E,v.focus()})),$.onsubmit=async m=>{if(m.preventDefault(),!v.value.trim())return;let d=q;try{if(await X(j,()=>K(`/api/races/${a.id}/comments`,{method:"POST",body:{text:(E?`【${E}】`:"")+v.value.trim()}})),d!==q)return;await Te(a.id,"talk");let f=document.querySelector(".tk-list li:last-child");f==null||f.scrollIntoView({block:"center"})}catch(f){C(f.message),j.disabled=!1}},t.querySelectorAll("[data-del]").forEach(m=>{m.onclick=async()=>{if(!await gt("このコメントを削除しますか？","削除する"))return;let d=q;try{await ae("削除しています…",()=>K(`/api/comments/${m.dataset.del}`,{method:"DELETE"}),"削除しました"),d===q&&Te(a.id,"talk")}catch(f){C(f.message)}}})}var Se=[["recovery","回収率",e=>{var t;return(t=e.recovery)!=null?t:-1},e=>J(e.recovery)],["profit","収支",e=>e.profit,e=>`${e.profit>0?"+":""}${R(e.profit)}`],["hitRate","的中率",e=>{var t;return(t=e.hitRate)!=null?t:-1},e=>J(e.hitRate)],["honmei","◎勝率",e=>{var t;return(t=e.honmeiWinRate)!=null?t:-1},e=>J(e.honmeiWinRate)]];async function ct(e="all"){V("rank");let t=k.info.today,a=t.slice(0,7),n=t.slice(0,4),s=q,{rows:o}=await se(`/api/ranking?period=${encodeURIComponent(e)}`);if(s!==q)return;let i=[["all","通算"],[n,`${n}年`],[a,`${Number(a.slice(5))}月`]],p=Se.some(r=>r[0]===k.rankSort)?k.rankSort:"recovery",[,y,u,S]=Se.find(r=>r[0]===p),T=[...o].sort((r,m)=>u(m)-u(r)||m.profit-r.profit),w=k.me.id,$=r=>r==null?"-":`${Math.round(r)}%`,v=(r,m="")=>`<a class="r-avatar ${m}" href="#/u/${r.userId}" style="background:${ee(r)}" aria-label="${c(r.name)}さんのページ">${c((r.name||"?").slice(0,1))}</a>`,j=r=>`<span class="${r.profit>0?"plus":r.profit<0?"minus":""}">${r.profit>0?"+":""}${R(r.profit)}</span>`,I=[T[1],T[0],T[2]].map((r,m)=>{if(!r)return'<div class="pd-col empty"></div>';let d=[2,1,3][m];return`<div class="pd-col p${d} ${r.userId===w?"me":""}">
      ${d===1?'<span class="crown" aria-hidden="true"></span>':""}
      ${v(r)}
      <b class="pd-name one">${c(r.name)}</b>
      <span class="pd-val">${S(r)}</span>
      <div class="pd-stand"><span>${d}</span></div>
    </div>`}).join(""),E=o.filter(r=>r.bestPay>0).sort((r,m)=>m.bestPay-r.bestPay)[0],h=o.filter(r=>r.hitRaces>0).sort((r,m)=>m.hitRaces-r.hitRaces)[0],b=o.filter(r=>r.honmeiWin>0).sort((r,m)=>{var d,f;return m.honmeiWin-r.honmeiWin||((d=m.honmeiWinRate)!=null?d:0)-((f=r.honmeiWinRate)!=null?f:0)})[0],l=[E&&`<a class="hl ${ie(E.bestPay)}" href="${E.bestRace?`#/r/${E.bestRace.id}/all`:"#/rank"}"><small>最高払戻</small><b>${R(E.bestPay)}</b><span class="one">${c(E.name)}${E.bestRace?`・${c(E.bestRace.venue)}${E.bestRace.raceNo}R`:""}</span></a>`,h&&`<div class="hl"><small>的中数</small><b>${h.hitRaces}<em>回</em></b><span class="one">${c(h.name)}</span></div>`,b&&`<div class="hl"><small>◎的中</small><b>${b.honmeiWin}<em>回</em></b><span class="one">${c(b.name)}</span></div>`].filter(Boolean);O.innerHTML=`
    <div class="seg">${i.map(([r,m])=>`<a class="${r===e?"on":""}" href="#/rank/${r}">${m}</a>`).join("")}</div>
    ${o.length?`
    <section class="card podium-card">
      <div class="pc-head"><h2>ランキング</h2><span>${y}順</span></div>
      <div class="podium">${I}</div>
    </section>
    ${l.length?`<div class="hls">${l.join("")}</div>`:""}
    <section class="card">
      <div class="sort-tabs">${Se.map(([r,m])=>`<button class="${r===p?"on":""}" data-sort="${r}">${m}</button>`).join("")}</div>
      <ol class="rk-list">${T.map((r,m)=>{var d;return`<li class="${r.userId===w?"me":""} ${m<3?`t${m+1}`:""}">
        <span class="rk-no">${m+1}</span>
        ${v(r)}
        <span class="rk-main">
          <span class="rk-top"><a class="one who-link" href="#/u/${r.userId}"><b>${c(r.name)}</b></a>${r.userId===w?'<span class="you">あなた</span>':""}</span>
          <span class="rk-bar" title="回収率"><i style="width:${Math.min(100,((d=r.recovery)!=null?d:0)/2)}%"></i><s></s></span>
        </span>
        <span class="rk-val"><b>${S(r)}</b><small>${p==="profit"?`回収 ${J(r.recovery)}`:j(r)}</small></span>
        <span class="rk-stats"><span>${r.races}R</span><span>的中 ${$(r.hitRate)}</span><span>◎勝 ${$(r.honmeiWinRate)}</span><span>◎複 ${$(r.honmeiTop3Rate)}</span></span>
      </li>`}).join("")}</ol>
      <p class="hint">バーは回収率（縦線が100%）。回収率 = 払戻 ÷ 購入額、的中 = 買い目を入れたレースで払戻があった割合、◎勝・◎複 = ◎の馬が1着・3着以内だった割合。</p>
    </section>`:'<div class="card empty-rank"><b>まだランキングがありません</b><p class="muted">結果が確定したレースの予想がたまると表示されます。</p></div>'}`,O.querySelectorAll("[data-sort]").forEach(r=>r.addEventListener("click",()=>{k.rankSort=r.dataset.sort,ct(e)}))}var Ae="keiba-board-theme";function dt(e=(()=>{try{return localStorage.getItem(Ae)||"auto"}catch{return"auto"}})()){e==="auto"?delete document.documentElement.dataset.theme:document.documentElement.dataset.theme=e;for(let t of document.styleSheets){let a;try{a=t.cssRules}catch{continue}for(let n of a){if(!(n instanceof CSSMediaRule))continue;let s=n.__kbMedia||(/prefers-color-scheme:\s*dark/.test(n.media.mediaText)?n.media.mediaText:null);s&&(n.__kbMedia=s,n.media.mediaText=e==="dark"?"all":e==="light"?"not all":s)}}}dt();var Le=e=>`${e>0?"+":e<0?"−":""}${Math.abs(e||0).toLocaleString("ja-JP")}円`,mt=e=>{let t=Math.abs(e||0),a=t>=1e4?`${(t/1e4).toFixed(t>=1e5?0:1).replace(/\.0$/,"")}万`:t.toLocaleString("ja-JP");return`${e>0?"+":e<0?"−":"±"}${a}`},ta=e=>{if(!e)return"";let t=new Date(e);return`${t.getFullYear()}年${t.getMonth()+1}月から参加`};function aa(e){let t=Math.max(1,...e.map(n=>Math.abs(n.profit)));return`<div class="mchart" role="img" aria-label="月ごとの収支">${e.map(n=>{let s=Math.round(Math.abs(n.profit)/t*100),o=n.profit>0?"up":n.profit<0?"down":"zero",i=`${Number(n.month.slice(5))}月 ${n.races?`${Le(n.profit)}（${n.races}R・購入 ${R(n.invest)}・払戻 ${R(n.ret)}）`:"予想なし"}`;return`<div class="mc-col ${o}" tabindex="0" title="${c(i)}" aria-label="${c(i)}">
      <div class="mc-half up">${n.profit>0?`<i style="height:${s}%"></i>`:""}</div>
      <div class="mc-half down">${n.profit<0?`<i style="height:${s}%"></i>`:""}</div>
      <b>${n.races?mt(n.profit):"—"}</b><small>${Number(n.month.slice(5))}月</small>
    </div>`}).join("")}</div>`}async function be(e){let t=e===k.me.id;V(t?"me":"member");let a=q,n=await se(`/api/users/${e}`);if(a!==q)return;let s=n.user;document.getElementById("page-title").textContent=t?"マイページ":`${s.name}さん`;let o=k.mpPeriod||"all",i=n.stats[o],p=ee(s),y=[["収支",`<span class="${i.profit>0?"plus":i.profit<0?"minus":""}">${i.races?Le(i.profit):"—"}</span>`,i.races?`購入 ${R(i.invest)}・払戻 ${R(i.ret)}`:"結果が出た予想はまだありません","wide"],["回収率",J(i.recovery),"払戻 ÷ 購入"],["的中率",J(i.hitRate),i.ticketRaces?`${i.hitRaces}/${i.ticketRaces}レース`:""],["◎の勝率",J(i.honmeiWinRate),i.honmei?`${i.honmeiWin}/${i.honmei}回`:""],["◎の複勝率",J(i.honmeiTop3Rate),i.honmei?`${i.honmeiTop3}/${i.honmei}回`:""],["予想したレース",`${i.races}<em>R</em>`,"結果確定分"],["最高払戻",i.bestPay?R(i.bestPay):"—",i.bestRace?`${i.bestRace.venue}${i.bestRace.raceNo}R ${i.bestRace.name}`:"",i.bestRace?`#/r/${i.bestRace.id}/all`:""]],u=n.history.map($=>{let v=$.race,j=new Date(`${v.date}T12:00:00+09:00`),I=$.settled?$.tickets?`<b class="${$.ret-$.invest>0?"plus":$.ret-$.invest<0?"minus":""}">${Le($.ret-$.invest)}</b><small>${R($.invest)}→${R($.ret)}</small>`:"<small>印のみ</small>":`<small>${$.started?"結果待ち":"発走前"}</small>${$.tickets?`<small>${R($.invest)}</small>`:""}`,E=$.honmei?`<span class="mh-hon">◎ ${c($.honmei.name||`${$.honmei.umaban}番`)}${$.honmei.rank?`<i class="r${Math.min($.honmei.rank,4)}">${$.honmei.rank}着</i>`:""}</span>`:'<span class="mh-hon muted">◎なし</span>';return`<a class="mh-row" href="#/r/${v.id}/all">
      <span class="mh-date"><b>${j.getMonth()+1}/${j.getDate()}</b><small>${c(v.venue||"")}${v.raceNo}R</small></span>
      <span class="mh-main"><span class="mh-name one">${re(v.grade)}${c(v.name||"")}</span>${E}</span>
      <span class="mh-side">${$.hit?'<span class="stamp sm">的中</span>':""}${I}</span>
    </a>`}).join("");if(O.innerHTML=`
    ${t?"":'<a class="back-pill" href="#/members">‹ メンバー</a>'}
    <section class="card mp-head" style="--mc:${p}">
      <span class="mp-avatar" style="background:${p}">${c(s.name.slice(0,1))}</span>
      <div class="mp-id">
        <h1><span class="one">${c(s.name)}</span>${s.isAdmin?'<span class="badge">管理者</span>':""}${t?'<span class="you">あなた</span>':""}</h1>
        <p class="mp-bio">${s.bio?c(s.bio):t?'<span class="muted">下の「設定」でひとことを書けます</span>':""}</p>
        <small>${[ta(s.since),`予想 ${n.historyTotal+n.pending}件`,`コメント ${n.comments}件`].filter(Boolean).join("・")}</small>
      </div>
    </section>
    <div class="seg mp-seg">${[["all","全期間"],["year","今年"],["month","今月"]].map(([$,v])=>`<button class="${$===o?"on":""}" data-period="${$}">${v}</button>`).join("")}</div>
    <div class="mp-tiles">${y.map(([$,v,j,I])=>{let E=I&&I.startsWith("#")?"a":"div";return`<${E} class="mp-tile ${I==="wide"?"wide":""}" ${E==="a"?`href="${I}"`:""}><small>${$}</small><b>${v}</b>${j?`<span class="one">${c(j).replace(/&lt;\/?em&gt;/g,"")}</span>`:""}</${E}>`}).join("")}</div>
    <section class="card"><h2>月ごとの収支</h2>${aa(n.monthly)}
      <p class="hint">結果が確定したレースの買い目の収支です。棒にふれると購入額・払戻額が出ます。</p></section>
    <section class="card"><h2>予想の履歴</h2>
      ${u?`<div class="mh-list">${u}</div>`:'<p class="muted">まだ予想がありません。</p>'}
      ${n.pending?`<p class="hint">ほかに発走前の予想が ${n.pending}件あります（発走すると見られます）。</p>`:""}
    </section>
    ${t?`<section class="card mp-settings"><h2>設定</h2>
      <form id="f-profile">
        <label class="field"><span>名前（ログインにも使います）</span><input name="name" maxlength="20" value="${c(s.name)}" required></label>
        <label class="field"><span>ひとこと</span><input name="bio" maxlength="60" value="${c(s.bio||"")}" placeholder="例: 穴党です。ダートが好き"></label>
        <div class="field"><span>アイコンの色</span><div class="swatches">${Vt.map($=>`<button type="button" class="sw ${$===(s.color||"")?"on":""}" data-color="${$}" style="background:${$}" aria-label="色 ${$}"></button>`).join("")}<button type="button" class="sw auto ${s.color?"":"on"}" data-color="" aria-label="おまかせ">自動</button></div></div>
        <button class="btn primary">プロフィールを保存</button>
      </form>
      <div class="mp-sep"></div>
      <form id="f-pin">
        <h3>暗証番号の変更</h3>
        <div class="row2"><label class="field"><span>今の暗証番号</span><input name="pin" type="password" inputmode="numeric" maxlength="8" autocomplete="current-password" required></label>
        <label class="field"><span>新しい暗証番号（4〜8桁）</span><input name="newPin" type="password" inputmode="numeric" maxlength="8" autocomplete="new-password" required></label></div>
        <button class="btn">暗証番号を変える</button>
      </form>
      <div class="mp-sep"></div>
      <h3>画面の色（この端末だけ）</h3>
      <div class="seg" id="theme-seg">${[["auto","自動"],["light","ライト"],["dark","ダーク"]].map(([$,v])=>`<button class="${$===(localStorage.getItem(Ae)||"auto")?"on":""}" data-theme="${$}">${v}</button>`).join("")}</div>
      <div class="mp-sep"></div>
      <button class="btn" id="mp-logout">ログアウト</button>
    </section>`:""}`,O.querySelectorAll("[data-period]").forEach($=>{$.onclick=()=>{k.mpPeriod=$.dataset.period,be(e)}}),!t)return;let S=document.getElementById("f-profile"),T=s.color||"";S.querySelectorAll("[data-color]").forEach($=>{$.onclick=()=>{T=$.dataset.color,S.querySelectorAll("[data-color]").forEach(v=>v.classList.toggle("on",v===$))}}),S.onsubmit=async $=>{$.preventDefault();try{let v=await X(S.querySelector(".btn.primary"),()=>ae("保存しています…",()=>K("/api/me",{method:"PUT",body:{name:S.name.value,bio:S.bio.value,color:T}}),"プロフィールを保存しました")),j=v.user.name!==k.me.name;k.me={...k.me,...v.user},k.info.user=k.me,G.clear(),j&&C(`次からは「${v.user.name}」でログインしてください`),a===q&&be(e)}catch(v){C(v.message)}};let w=document.getElementById("f-pin");w.onsubmit=async $=>{$.preventDefault();try{await X(w.querySelector(".btn"),()=>ae("変更しています…",()=>K("/api/me",{method:"PUT",body:{pin:w.pin.value,newPin:w.newPin.value}}),"暗証番号を変えました")),w.reset()}catch(v){C(v.message)}},document.querySelectorAll("#theme-seg [data-theme]").forEach($=>{$.onclick=()=>{try{localStorage.setItem(Ae,$.dataset.theme)}catch{}dt($.dataset.theme),document.querySelectorAll("#theme-seg [data-theme]").forEach(v=>v.classList.toggle("on",v===$))}}),document.getElementById("mp-logout").onclick=()=>document.getElementById("logout").click()}async function sa(){V("members");let e=q,t=await se("/api/members");e===q&&(O.innerHTML=`
    <div class="mem-grid">${t.members.map(a=>`<a class="card mem ${a.id===k.me.id?"me":""}" href="#/u/${a.id}">
      <span class="mem-av" style="background:${ee(a)}">${c(a.name.slice(0,1))}</span>
      <span class="mem-main">
        <b><span class="one">${c(a.name)}</span>${a.isAdmin?'<span class="badge">管理者</span>':""}${a.id===k.me.id?'<span class="you">あなた</span>':""}</b>
        <small class="one">${a.bio?c(a.bio):`予想 ${a.predictions}件`}</small>
      </span>
      <span class="mem-val">${a.races?`<b class="${a.profit>0?"plus":a.profit<0?"minus":""}">${mt(a.profit)}</b><small>回収 ${J(a.recovery)}</small>`:"<small>成績なし</small>"}</span>
    </a>`).join("")}</div>
    <p class="hint">名前をタップすると、その人の収支・予想の履歴が見られます。</p>`)}var na=[["単勝","たんしょう","1着の馬を当てる","1頭",1],["複勝","ふくしょう","3着以内に入る馬を当てる（出走7頭以下は2着以内）","1頭",1],["枠連","わくれん","1着・2着の馬の「枠番号」の組み合わせ（順番は問わない）","2枠",2],["馬連","うまれん","1着・2着の馬の組み合わせ（順番は問わない）","2頭",3],["ワイド","ワイド","3着以内に入る2頭の組み合わせ（順番は問わない）","2頭",2],["馬単","うまたん","1着→2着を順番どおりに当てる","2頭",4],["3連複","さんれんぷく","1〜3着の3頭の組み合わせ（順番は問わない）","3頭",4],["3連単","さんれんたん","1着→2着→3着を順番どおりに当てる","3頭",5]],oa=[["◎","本命","いちばん勝つと思う馬。1頭だけ"],["○","対抗","本命のライバル。1頭だけ"],["▲","単穴","勝ってもおかしくない3番手。1頭だけ"],["△","連下","2〜3着ならありそうな馬"],["☆","穴","人気はないけど一発ありそうな馬"],["✓","注目","気になる・押さえておきたい馬"]],ia=[["出馬表（しゅつばひょう）","出走する馬の一覧。枠番・馬番・騎手・斤量などが載ります。"],["枠番・馬番","馬番は1頭ずつの番号、枠番は1〜8の色分けのグループ。木〜金曜に決まります（枠順確定）。"],["特別登録・出走予定馬","大きなレースは約2週間前に出走を希望する馬が登録されます。頭数が多いときは抽選や賞金順で除外されることも。"],["オッズ・人気","オッズは100円が何円になるかの倍率（3.5倍なら350円）。オッズが低い順に1番人気、2番人気…"],["斤量（きんりょう）","馬が背負う重さ（騎手＋道具）。重いほど不利と言われます。"],["芝・ダート","コースの種類。芝は芝生、ダートは砂。得意不得意が分かれます。"],["重賞・G1","G1・G2・G3 は格の高いレース（G1が最高）。L はリステッド（重賞の次の格）。"],["馬場状態","良 → 稍重 → 重 → 不良 の順に、雨などで走りにくい状態。"],["乗り替わり","前のレースと騎手が替わること。この画面では「替」と出ます。"],["近5走","その馬の最近5レースの成績。着順・コース・タイムなどで調子を見ます。"],["払戻（はらいもどし）","当たったときに戻ってくるお金。この画面では100円あたりの金額で出ます。"]],ut=()=>`
  <div class="hp-marks">${oa.map(([e,t,a])=>`<div class="hp-mark"><span class="mk hp-mk ${he[e]}">${e}</span><b>${t}</b><small>${a}</small></div>`).join("")}</div>
  <p class="hint">印は自分のメモ兼、みんなへの意思表示です。「みんな」タブでは全員の印を点数にして（◎5点・○4点・▲3点…）集計します。</p>`,pt=()=>`
  <div class="hp-bets">${na.map(([e,t,a,n,s])=>`<div class="hp-bet"><div class="hp-bet-h"><b>${e}</b><small>${t}</small><span class="hp-stars" aria-label="むずかしさ${s}">${"★".repeat(s)}<s>${"★".repeat(5-s)}</s></span></div><p>${a}</p><small class="muted">選ぶもの: ${n}</small></div>`).join("")}</div>
  <p class="hint">★が多いほど当てるのが難しいぶん、当たったときの払戻が大きくなります。最初は<b>単勝・複勝・ワイド</b>がおすすめ。</p>`,$t=()=>`
  <dl class="hp-dl">
    <dt>通常</dt><dd>1点ずつ選びます。例: 馬連 3-7 → 1点。</dd>
    <dt>ながし</dt><dd>「軸」の馬を決めて、相手を何頭か選びます。例: 馬連 軸3 → 相手 1,5,7 → 3点（3-1, 3-5, 3-7）。</dd>
    <dt>ボックス</dt><dd>選んだ馬の組み合わせを全部買います。例: 3連複 1,3,5,7 ボックス → 4点。</dd>
    <dt>フォーメーション</dt><dd>着順ごとに候補を選びます。例: 3連単 1着 3 / 2着 1,5 / 3着 1,5,7 → 4点。</dd>
  </dl>
  <p class="hint">金額は1点あたり100円単位。「合計 = 点数 × 金額」です。</p>`;function la(e){var s;V("help"),localStorage.setItem(Me,"1");let t=((s=k.info)==null?void 0:s.reveal)||"after-own",a=t==="always"?"いつでも、みんなの予想を見られます。":t==="after-start"?"他の人の予想は、レースの発走時刻を過ぎると見られます。":"他の人の予想は、自分の予想を保存すると見られるようになります（発走後は全員見られます）。カンニング防止です。",n=(o,i,p,y=!1)=>`<details class="card hp-sec" id="help-${o}" ${y?"open":""}><summary><span>${i}</span><span class="chev" aria-hidden="true"></span></summary><div class="hp-body">${p}</div></details>`;if(O.innerHTML=`
    <div class="card hp-hero">
      <h1>使い方ガイド</h1>
      <p>仲間内で競馬の予想を見せ合うためのページです。<b>本当のお金は動きません。</b>馬券は「もし買ったら」の記録で、当たり・外れと収支を自動で計算します。</p>
      <ol class="hp-steps">
        <li><b>レースを選ぶ</b><small>トップの開催日・競馬場から</small></li>
        <li><b>印を付ける</b><small>◎○▲… を馬に付ける</small></li>
        <li><b>買い目を作って保存</b><small>券種・馬・金額を順に選ぶ</small></li>
        <li><b>結果を待つ</b><small>レース後に自動で判定</small></li>
      </ol>
    </div>
    ${n("flow","予想のしかた",`
      <p><b>1. レースを開く</b> トップの日付バーで開催日を選び、競馬場をタップすると12レースが出ます。G1などの重賞は上に大きく出ます。</p>
      <p><b>2. 出馬表で印を付ける</b> 馬の右の丸をタップするたびに ◎→○→▲→△→☆→✓→なし と変わります。馬の行をタップすると<b>近5走・騎手・映像へのリンク</b>が開きます。</p>
      <p><b>3. 買い目を作る</b> 「買い目を追加」から、券種 → 買い方 → 馬 → 金額 の順に選びます。点数と合計金額は自動で計算されます。</p>
      <p><b>4. 保存する</b> 画面の下に出る<b>「予想を保存」</b>のバーを押すまでは保存されません。発走時刻を過ぎると変更できなくなります。</p>
      <p><b>5. 結果</b> レースが終わると払戻を自動で取り込み、当たった買い目に「的中」が付きます。</p>`,!0)}
    ${n("marks","印（しるし）の意味",ut())}
    ${n("bets","馬券の種類（券種）",pt())}
    ${n("ways","買い方（通常・ながし・ボックス・フォーメーション）",$t())}
    ${n("share","みんなの予想・コメント",`
      <p>レースの「みんな」タブで、メンバーの印と買い目が見られます。${a}</p>
      <p>「コメント」タブはレースごとの掲示板です。自分のコメントは右のゴミ箱アイコンで消せます。</p>
      <p>名前やアイコンをタップすると、その人のページ（収支・予想の履歴）が開きます。</p>`)}
    ${n("rank","ランキング・マイページの見方",`
      <dl class="hp-dl">
        <dt>収支</dt><dd>払戻の合計 − 購入額の合計。プラスなら勝ち。</dd>
        <dt>回収率</dt><dd>払戻 ÷ 購入額。100%を超えればプラス。</dd>
        <dt>的中率</dt><dd>買い目を入れたレースのうち、払戻があったレースの割合。</dd>
        <dt>◎勝率・◎複勝率</dt><dd>本命（◎）にした馬が1着・3着以内に来た割合。見る目の指標です。</dd>
      </dl>
      <p>マイページでは月ごとの収支グラフ、予想の履歴、名前・ひとこと・色・暗証番号・表示テーマ（ライト/ダーク）の変更ができます。</p>`)}
    ${n("early","枠順が決まる前のレース・この先の大レース",`
      <p>G1などの大きなレースは、約2週間前から<b>出走予定馬（特別登録馬）</b>が出ます。JRA公式の「特別レース登録馬」とnetkeibaから自動で取り込み、トップの<b>「この先の大レース」</b>に出します。</p>
      <p>枠順が決まる前でも印は付けられます。枠順が決まると、付けた印はそのまま馬番に引き継がれます。買い目は枠順確定後（木〜金曜）に作れます。</p>`)}
    ${n("install","スマホのホーム画面に追加する",`
      <p><b>iPhone（Safari）</b> 下の共有ボタン <span class="hp-key">□↑</span> →「ホーム画面に追加」。</p>
      <p><b>Android（Chrome）</b> 右上の <span class="hp-key">⋮</span> →「ホーム画面に追加」または「アプリをインストール」。</p>
      <p class="hint">アプリのように全画面で開けます。ログインは端末に保存されるので、次からは入力不要です。</p>`)}
    ${n("words","競馬用語ミニ辞典",`<dl class="hp-dl">${ia.map(([o,i])=>`<dt>${o}</dt><dd>${i}</dd>`).join("")}</dl>`)}
    ${n("faq","こまったとき",`
      <dl class="hp-dl">
        <dt>レースが出てこない</dt><dd>出馬表は開催の2日前（木曜）ごろに出ます。大きなレースは「この先の大レース」に先に出ます。取り込みは自動で、少し時間がかかることがあります。</dd>
        <dt>予想が保存されない</dt><dd>下の「予想を保存」を押したか確認してください。発走時刻を過ぎると保存できません。</dd>
        <dt>暗証番号を忘れた</dt><dd>管理者に相談してください。</dd>
        <dt>画面がおかしい</dt><dd>ページを再読み込みしてください。</dd>
      </dl>`)}
    ${k.me?"":'<p class="center"><a class="btn primary" href="#/login">ログイン画面へ</a></p>'}`,e){let o=document.getElementById(`help-${e}`);o&&(o.open=!0,o.scrollIntoView({block:"start"}))}}function ra(e){let t=new Date(`${e}T12:00:00+09:00`),a=(6-t.getUTCDay()+7)%7||7;return t.setUTCDate(t.getUTCDate()+a),t.toISOString().slice(0,10)}async function ht(){if(V("admin"),!k.me.isAdmin){O.innerHTML='<div class="card">管理者だけが使えます。</div>';return}let e=q,t=await K("/api/admin/status");if(e!==q)return;O.innerHTML=`
    <div class="card"><h2>手動で取得</h2>
      ${t.fetchEnabled?'<p class="muted small">自動取得は有効です。通常は操作不要です。</p>':'<div class="notice">自動取得は無効です（FETCH_ENABLED=0）。</div>'}
      <form id="f-list" class="row"><input type="date" name="date" value="${k.info.today}" style="width:auto"><button class="btn">この日のレース一覧を取得</button></form>
      <form id="f-race" class="row" style="margin-top:10px"><input name="raceId" placeholder="race_id（12桁）" style="width:180px" inputmode="numeric">
        <select name="kind" style="width:auto"><option value="all">出馬表+オッズ+近5走+結果</option><option value="shutuba">出馬表</option><option value="odds">オッズ</option><option value="result">結果</option><option value="past">近5走</option></select>
        <button class="btn">取得</button></form>
    </div>
    ${window.KB_API?`<div class="card"><h2>出走予定馬の確認</h2>
      <p class="muted small">netkeiba から何が返ってきているかを調べます（保存はしません）。結果をコピーして送ってください。</p>
      <form id="f-probe" class="row"><input type="date" name="date" value="${ra(k.info.today)}" style="width:auto"><button class="btn">調べる</button></form>
      <div id="probe-out"></div></div>`:""}
    <div class="card"><h2>次に取得する予定</h2>
      <div class="log">${t.pending.map(s=>`<div>${c(s.kind)} ${c(s.id||s.date)}</div>`).join("")||'<span class="muted">なし</span>'}</div></div>
    <div class="card"><h2>取得ログ</h2>
      <div class="log">${t.log.map(s=>`<div class="${s.level==="error"?"error":""}">${$e(s.at)} ${c(s.message)}</div>`).join("")||'<span class="muted">まだありません</span>'}</div></div>
    <div class="card"><h2>メンバー</h2>
      <ul class="comments">${t.users.map(s=>`<li class="row"><b>${c(s.name)}</b>${s.isAdmin?'<span class="badge">管理者</span>':""}<span class="spacer"></span>
        <button class="btn small" data-reset="${s.id}" data-name="${c(s.name)}">暗証番号を再設定</button></li>`).join("")}</ul></div>`;let a=async(s,o)=>{let i=q;try{let p=await X(o,()=>ae("netkeiba から取得しています…（数十秒かかることがあります）",()=>K("/api/admin/fetch",{method:"POST",body:s})));C(`✓ ${p.message}`),i===q&&ht()}catch(p){C(p.message)}},n=document.getElementById("f-probe");n&&(n.onsubmit=async s=>{s.preventDefault();let o=n.querySelector("button");try{let i=await X(o,()=>ae("netkeiba を調べています…",()=>K("/api/admin/probe",{method:"POST",body:{date:n.date.value}}))),p=document.getElementById("probe-out");p.innerHTML=`<pre class="probe">${c(i.report)}</pre><button class="btn small" id="probe-copy">結果をコピー</button>`,document.getElementById("probe-copy").onclick=async()=>{try{await navigator.clipboard.writeText(i.report),C("✓ コピーしました")}catch{let u=document.createRange();u.selectNodeContents(p.querySelector("pre")),getSelection().removeAllRanges(),getSelection().addRange(u),C("選択しました。コピーしてください")}}}catch(i){C(i.message)}}),document.getElementById("f-list").onsubmit=s=>{s.preventDefault(),a({kind:"list",date:s.target.date.value},s.target.querySelector("button"))},document.getElementById("f-race").onsubmit=s=>{s.preventDefault(),a({kind:s.target.kind.value,id:s.target.raceId.value.trim()},s.target.querySelector("button"))},O.querySelectorAll("[data-reset]").forEach(s=>{s.onclick=async()=>{let o=await kt(`${s.dataset.name} さんの新しい暗証番号（4〜8桁）`,{inputmode:"numeric"});if(o)try{await K(`/api/admin/users/${s.dataset.reset}/reset-pin`,{method:"POST",body:{pin:o}}),C("再設定しました")}catch(i){C(i.message)}}})}})();
