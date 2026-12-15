(()=>{var $e="keiba-board-token",he={get(){try{return localStorage.getItem($e)}catch{return null}},set(e){try{localStorage.setItem($e,e)}catch{}},del(){try{localStorage.removeItem($e)}catch{}}};function Be(e){let t=window.__kb||(window.__kb={});window.KB_API=async(s,a,n)=>{var c;t.sent=(t.sent||0)+1,t.last=`${s} ${a}`;let o;try{let p=await e(JSON.stringify({method:s,path:a,body:n||null,token:he.get()}));t.got=(t.got||0)+1;try{o=typeof p=="string"?JSON.parse(p):p}catch{o={status:500,data:{error:`サーバーの返事が読めません: ${String(p).slice(0,200)}`}}}}catch(p){return t.failed=String(p&&p.message||p),{status:500,data:{error:"通信に失敗しました。電波の良いところでもう一度お試しください"}}}return(c=o==null?void 0:o.data)!=null&&c.token&&he.set(o.data.token),(a==="/api/logout"||(o==null?void 0:o.status)===401&&a!=="/api/login")&&he.del(),o}}Be(async e=>{let t=await fetch(window.KB_GAS_URL,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:e,redirect:"follow"});if(!t.ok)throw new Error(`HTTP ${t.status}`);return t.text()});var H={tansho:{label:"単勝",picks:1,ordered:!0},fukusho:{label:"複勝",picks:1,ordered:!0},wakuren:{label:"枠連",picks:2,ordered:!1,frame:!0},umaren:{label:"馬連",picks:2,ordered:!1},wide:{label:"ワイド",picks:2,ordered:!1},umatan:{label:"馬単",picks:2,ordered:!0},sanrenpuku:{label:"3連複",picks:3,ordered:!1},sanrentan:{label:"3連単",picks:3,ordered:!0}};function Xe(e,t){return(H[e].ordered?t:[...t].sort((n,o)=>n-o)).join("-")}function Ne(e,t){if(t===0)return[[]];let s=[];return e.forEach((a,n)=>{let o=e.filter((c,p)=>p!==n);for(let c of Ne(o,t-1))s.push([a,...c])}),s}function Ce(e,t){if(t===0)return[[]];let s=[];return e.forEach((a,n)=>{for(let o of Ce(e.slice(n+1),t-1))s.push([a,...o])}),s}function Z(e){var o;let t=H[e.type];if(!t)return[];let s=t.picks,a=new Map,n=[];if(e.mode==="box"){let c=[...new Set((((o=e.cols)==null?void 0:o[0])||[]).map(Number))].sort((p,b)=>p-b);if(n=t.ordered?Ne(c,s):Ce(c,s),t.frame)for(let p of c)n.push([p,p])}else{let c=(e.cols||[]).slice(0,s).map(p=>[...new Set((p||[]).map(Number))]);if(c.length<s)return[];n=[[]];for(let p of c){let b=[];for(let u of n)for(let g of p)b.push([...u,g]);n=b}n=n.filter(p=>t.frame||new Set(p).size===p.length)}for(let c of n){if(c.some(b=>!Number.isInteger(b)||b<1||b>18))continue;let p=Xe(e.type,c);a.has(p)||a.set(p,t.ordered?c:[...c].sort((b,u)=>b-u))}return[...a.values()]}function be(e){return e.umaban!=null?String(e.umaban):e.horseId?`h:${e.horseId}`:`n:${e.name}`}function fe(e){return!!(e!=null&&e.length)&&e.every(t=>t.umaban!=null)}var _=document.getElementById("app"),x={me:null,info:null,venue:null},l=e=>String(e!=null?e:"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),q=e=>e==null?"-":`${Number(e).toLocaleString("ja-JP")}円`,U=e=>e==null?"-":`${e}%`,Me=["日","月","火","水","木","金","土"],He=e=>{let t=new Date(`${e}T12:00:00+09:00`);return`${t.getMonth()+1}/${t.getDate()}(${Me[t.getDay()]})`},ue=e=>new Date(e).toLocaleString("ja-JP",{timeZone:"Asia/Tokyo",month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"}),le=e=>e?`<span class="grade ${l(e)}">${l(e)}</span>`:"";function P(e){let t=document.getElementById("toast");t.textContent=e,t.classList.add("show"),clearTimeout(P.timer),P.timer=setTimeout(()=>t.classList.remove("show"),2500)}var ge=0,Pe=null;function De(e){ge=Math.max(0,ge+e);let t=document.getElementById("progress");t&&(clearTimeout(Pe),ge>0?Pe=setTimeout(()=>t.classList.add("on"),120):t.classList.remove("on"))}async function z(e,t){e&&(e.disabled=!0,e.classList.add("loading"));try{return await t()}finally{e&&e.isConnected&&(e.disabled=!1,e.classList.remove("loading"))}}function Ke({message:e,ok:t="OK",input:s=null}){return new Promise(a=>{let n=document.createElement("div");n.className="dlg",n.innerHTML=`<div class="dlg-back"></div><div class="dlg-box" role="dialog" aria-modal="true">
      <p>${l(e)}</p>
      ${s?`<input class="dlg-in" ${s.inputmode?`inputmode="${s.inputmode}"`:""} autocomplete="off">`:""}
      <div class="dlg-btns"><button class="btn" data-v="0">やめる</button><button class="btn ${t==="削除する"?"danger":"primary"}" data-v="1">${l(t)}</button></div></div>`,document.body.appendChild(n);let o=n.querySelector(".dlg-in"),c=p=>{n.remove(),a(p)};n.querySelector('[data-v="0"]').onclick=()=>c(s?null:!1),n.querySelector(".dlg-back").onclick=()=>c(s?null:!1),n.querySelector('[data-v="1"]').onclick=()=>c(s?o.value.trim()||null:!0),(o||n.querySelector('[data-v="1"]')).focus()})}var et=(e,t)=>Ke({message:e,ok:t}),tt=(e,t={})=>Ke({message:e,input:t});async function X(e,t,s){let a=document.getElementById("busy-pop");a.querySelector("span").textContent=e,a.classList.add("show");try{let n=await t();return a.classList.remove("show"),s&&P(`✓ ${s}`),n}catch(n){throw a.classList.remove("show"),n}}async function O(e,t={}){let s,a;(t.method||"GET")!=="GET"&&W.clear(),t.quiet||De(1);try{if(window.KB_API)({status:s,data:a}=await window.KB_API(t.method||"GET",e,t.body));else{let o=await fetch(e,{method:t.method||"GET",headers:t.body?{"Content-Type":"application/json"}:{},body:t.body?JSON.stringify(t.body):void 0});s=o.status,a=await o.json().catch(()=>({}))}}finally{t.quiet||De(-1)}if(a||(a={}),s===401&&!e.startsWith("/api/login"))throw G.go("#/login",{replace:!0}),new Error(a.error);if(s>=400){let o=new Error(a.error||`エラー (${s})`);throw o.data=a,o}return a}var W=new Map,L=0,at=4e3;async function ee(e){let t=W.get(e);if(t!=null&&t.promise)try{return await t.promise}catch{W.delete(e)}else if(t){if(Date.now()-t.at>at){let a=L;O(e,{quiet:!0}).then(n=>{if(W.set(e,{data:n,at:Date.now()}),a===L&&!x.dirty&&JSON.stringify(n)!==JSON.stringify(t.data)){let o=window.scrollY;ke().then(()=>window.scrollTo(0,o))}}).catch(()=>{})}return t.data}let s=await O(e);return W.set(e,{data:s,at:Date.now()}),s}function Ie(e,t=400){setTimeout(()=>{for(let s of e){if(W.has(s))continue;let a=O(s,{quiet:!0}).then(n=>(W.set(s,{data:n,at:Date.now()}),n));a.catch(()=>W.delete(s)),W.set(s,{promise:a})}},t)}var st={home:"レース",rank:"ランキング",admin:"管理",me:"マイページ",members:"メンバー",member:"メンバー"};function Q(e){let t=x.me;if(document.getElementById("menu-btn").hidden=!t,document.getElementById("nav-admin").hidden=!(t!=null&&t.isAdmin),document.getElementById("page-title").textContent=st[e]||"",t){let s=(t.name||"?").slice(0,1);document.getElementById("me-big").textContent=s,document.getElementById("me-big").style.background=te(t),document.getElementById("me-name").textContent=t.name,document.getElementById("me-role").textContent=t.isAdmin?"管理者":"メンバー"}document.querySelectorAll("[data-nav]").forEach(s=>s.classList.toggle("active",s.dataset.nav===e)),Re()}var F=document.getElementById("drawer"),Ae=document.getElementById("menu-btn");function nt(){var e;F.hidden=!1,requestAnimationFrame(()=>F.classList.add("open")),Ae.setAttribute("aria-expanded","true"),document.body.classList.add("lock"),(e=F.querySelector(".drawer-panel a, .drawer-panel button"))==null||e.focus({preventScroll:!0})}function Re(){F.hidden||(F.classList.remove("open"),Ae.setAttribute("aria-expanded","false"),document.body.classList.remove("lock"),setTimeout(()=>{F.classList.contains("open")||(F.hidden=!0)},200))}Ae.onclick=nt;F.addEventListener("click",e=>{e.target.closest("[data-close], a[data-nav]")&&Re()});document.addEventListener("keydown",e=>{e.key==="Escape"&&Re()});document.getElementById("logout").onclick=async()=>{await O("/api/logout",{method:"POST"}),x.me=null,G.go("#/login")};function ot(e){let t=(a,n=14)=>`<span class="sk" style="width:${a};height:${n}px"></span>`,s=(a,n="")=>`<div class="card sk-card ${n}">${a}</div>`;return e==="race"?`<div class="sk-row">${t("42%",36)}${t("26%",36)}</div>
      ${s(`${t("18%",24)}${t("40%",14)}${t("70%",30)}${t("85%",26)}`,"sk-hero")}
      ${s(`<div class="sk-row">${t("22%",44)}${t("22%",44)}${t("22%",44)}${t("22%",44)}</div>`)}
      ${s(Array.from({length:5},()=>`<div class="sk-row">${t("40px",40)}${t("60%",40)}${t("40px",40)}</div>`).join(""))}`:`${s(`<div class="sk-row">${t("30%",48)}${t("30%",48)}${t("30%",48)}</div>`)}
    ${s(`${t("20%",24)}${t("65%",32)}${t("80%",16)}`,"sk-hero")}
    ${s(`${t("50%",22)}`)}${s(`${t("50%",22)}`)}`}async function ke(){let t=(G.get().slice(1)||"/").split("/").filter(Boolean),s=++L;x.dirty=!1;let a=setTimeout(()=>{s===L&&x.me&&(_.innerHTML=ot(t[0]==="r"?"race":"home"))},150);try{if(x.info||(t.length||Ie(["/api/home"],0),x.info=await O("/api/me"),x.me=x.info.user),!x.me&&t[0]!=="login"){G.go("#/login",{replace:!0});return}return t[0]==="login"?it():t[0]==="r"?await we(t[1],t[2]):t[0]==="rank"?await Ve(t[1]):t[0]==="admin"?await Qe():t[0]==="me"?await pe(x.me.id):t[0]==="u"&&t[1]?await pe(t[1]):t[0]==="members"?await qt():await rt(t[0]==="d"?t[1]:null)}catch(n){n.message&&s===L&&(_.innerHTML=`<div class="card error">${l(n.message)}</div>`)}finally{clearTimeout(a)}}var G=(()=>{var a,n;let e=(n=(a=window.google)==null?void 0:a.script)==null?void 0:n.history,t=e?"":location.hash,s=()=>{window.scrollTo(0,0),ke()};if(e)e.setChangeHandler(o=>{var c;t=(c=o.location)!=null&&c.hash?`#${o.location.hash}`:"",s()});else{let o=()=>{location.hash!==t&&(t=location.hash,s())};window.addEventListener("popstate",o),window.addEventListener("hashchange",o)}return{get:()=>t,set(o){t=o;try{e?e.replace(null,null,o.slice(1)):history.replaceState(null,"",o)}catch{}},go(o,{replace:c=!1}={}){if(o===t){s();return}t=o;try{e?(c?e.replace:e.push)(null,null,o.slice(1)):history[c?"replaceState":"pushState"](null,"",o)}catch{}s()},start(){window.__kb&&(window.__kb.started=!0),ke()}}})();document.addEventListener("click",e=>{let t=e.target.closest('a[href^="#"]');!t||t.target||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.button||(e.preventDefault(),G.go(t.getAttribute("href")))});window.addEventListener("error",e=>{document.getElementById("boot-loading")&&(_.innerHTML=`<div class="card error">画面の読み込みでエラーが起きました：${l(e.message)}</div>`)});setTimeout(()=>{let e=document.getElementById("boot-loading");e&&(e.textContent="読み込みに時間がかかっています…（通信が遅いか、サーバーでエラーが起きている可能性があります）")},15e3);G.start();function it(){var t;Q(null);let e=(t=x.info)==null?void 0:t.needPasscode;_.innerHTML=`
  <form class="card login" id="login">
    <h1>🏇 競馬予想ボード</h1>
    <p class="muted small">仲間内で予想を共有するためのページです。初めての人は、名前と暗証番号を決めて登録してください。</p>
    <label class="field"><span>名前（ニックネーム）</span><input name="name" maxlength="20" autocomplete="username" required></label>
    <label class="field"><span>暗証番号（4〜8桁の数字）</span><input name="pin" type="password" inputmode="numeric" pattern="\\d{4,8}" autocomplete="current-password" required></label>
    ${e?'<label class="field"><span>合言葉（初回登録のときだけ）</span><input name="passcode" autocomplete="off"></label>':""}
    <p class="error" id="err"></p>
    <button class="btn primary" style="width:100%">ログイン / 登録</button>
  </form>`,document.getElementById("login").onsubmit=async s=>{s.preventDefault();let a=new FormData(s.target);try{let n=await z(s.target.querySelector("button"),()=>O("/api/login",{method:"POST",body:Object.fromEntries(a)}));x.me=n.user,x.info.user=n.user,G.go("#/")}catch(n){document.getElementById("err").textContent=n.message}}}var lt={G1:1,G2:2,G3:3,L:4},Y=e=>lt[e]||9;function oe(e){return e==null?"":e>=1e4?"p4":e>=5e3?"p3":e>=1e3?"p2":"p1"}var We=e=>`<span class="pay ${oe(e)}">${q(e)}</span>${e>=1e4?'<span class="man">万馬券</span>':""}`;function Ue(e){let t=new Date(e).getTime()-Date.now();if(t<=0)return"発走済み";let s=Math.floor(t/6e4);if(s<60)return`締切まであと${s}分`;let a=Math.floor(s/60);return a<24?`締切まであと${a}時間${s%60}分`:`締切まであと${Math.floor(a/24)}日`}var me=new Set((()=>{try{return JSON.parse(sessionStorage.getItem("openVenues")||"[]")}catch{return[]}})()),ct=()=>{try{sessionStorage.setItem("openVenues",JSON.stringify([...me]))}catch{}};async function rt(e){var u;Q("home");let t=L,s=await ee(`/api/home${e?`?date=${e}`:""}`);if(t!==L)return;let{dates:a,races:n}=s;e=s.date;let o=x.info.today,c=[...new Set(n.map(g=>g.venue))],p=n.filter(g=>Y(g.grade)<=3).sort((g,E)=>Y(g.grade)-Y(E.grade)||g.raceNo-E.raceNo),b=dt(a,e,o);_.innerHTML=`
    ${b}
    ${n.length?"":`<div class="card muted">${He(e)} のレースはまだ取得されていません。出馬表は通常、開催の2日前（木曜）ごろに出ます。${x.me.isAdmin?'<br><a href="#/admin">管理画面</a>から手動で取得もできます。':""}</div>`}
    ${p.length?`<div class="features">${p.map(mt).join("")}</div>`:""}
    ${(u=s.ahead)!=null&&u.length?`<section class="ahead" aria-label="この先の大レース">
      <h2 class="ahead-h">この先の大レース<small>登録馬が出ています。枠順確定前でも印を付けられます</small></h2>
      <div class="ahead-list">${s.ahead.map(g=>ut(g,o)).join("")}</div></section>`:""}
    ${c.map(g=>{let E=n.filter(S=>S.venue===g),I=[...E].sort((S,d)=>Y(S.grade)-Y(d.grade)||d.raceNo-S.raceNo).find(S=>S.raceNo===11||S.grade)||E.at(-1),$=E.filter(S=>S.mine).length,w=E.filter(S=>S.hasResult).length,R=`${e}:${g}`;return`<details class="card venue" data-key="${l(R)}" ${me.has(R)?"open":""}>
        <summary>
          <span class="venue-name">${l(g)}</span>
          <span class="v-info">
            <span class="v-sub">${E[0].kai?`${E[0].kai}回${l(g)}${E[0].day}日目 ・ `:""}${w===E.length?"全R確定":w?`${w}/${E.length}R確定`:`${E.length}R`}</span>
            ${I?`<span class="v-main">${I.raceNo}R ${le(I.grade)}${l(I.name)}</span>`:""}
          </span>
          <span class="v-mine ${$?"on":""}">予想<b>${$}</b>/${E.length}</span>
          <span class="chev" aria-hidden="true"></span>
        </summary>
        <div class="races">${E.map(pt).join("")}</div>
      </details>`}).join("")}`,_.querySelectorAll("details.venue").forEach(g=>{g.addEventListener("toggle",()=>{g.open?me.add(g.dataset.key):me.delete(g.dataset.key),ct()})}),Ie(p.slice(0,3).map(g=>`/api/races/${g.id}`))}function dt(e,t,s){var g,E;if(!e.length)return'<div class="card muted small">まだレース情報がありません</div>';let a=Math.max(3,Math.min(5,Math.floor((Math.min(innerWidth,980)-120)/64))),n=Math.max(0,e.findIndex(I=>I.date===t)),o=Math.min(Math.max(0,n-Math.floor(a/2)),Math.max(0,e.length-a)),c=e.slice(o,o+a),p=(g=e[n-1])==null?void 0:g.date,b=(E=e[n+1])==null?void 0:E.date,u=I=>{var S;let $=new Date(`${I.date}T12:00:00+09:00`),w=$.getDay(),R=(S=I.top)==null?void 0:S.grade;return`<a class="day ${I.date===t?"on":""} ${I.date===s?"today":""} ${w===0?"sun":w===6?"sat":""}" href="#/d/${I.date}" ${I.date===t?'aria-current="date"':""} aria-label="${$.getMonth()+1}月${$.getDate()}日${R?` ${l(R)}あり`:""}">
      <span class="wd">${I.date===s?"今日":Me[w]}</span>
      <b><small>${$.getMonth()+1}/</small>${$.getDate()}</b>
      ${R?`<i class="day-g ${l(R)}">${l(R)}</i>`:""}
    </a>`};return`<nav class="datebar" id="dates" aria-label="開催日">
    <a class="day-arrow ${p?"":"off"}" ${p?`href="#/d/${p}"`:'aria-disabled="true"'} aria-label="前の開催日">‹</a>
    <div class="days" style="--n:${c.length}">${c.map(u).join("")}</div>
    <a class="day-arrow ${b?"":"off"}" ${b?`href="#/d/${b}"`:'aria-disabled="true"'} aria-label="次の開催日">›</a>
  </nav>`}function mt(e){let t=e.hasResult?`<span>1着 <b>${l(e.winner||"")}</b></span>${e.topPay?`<span class="f-pay">3連単 ${We(e.topPay)}</span>`:""}`:`<span class="f-count">${e.postAt?Ue(e.postAt):""}</span>${e.favorite?`<span>1番人気 <b>${l(e.favorite)}</b></span>`:""}`;return`<a class="feature g-${l(e.grade)}" href="#/r/${e.id}">
    <div class="f-top"><span class="f-grade">${l(e.grade)}</span><span class="one">${l(e.venue)}${e.raceNo}R　${l(e.startTime||"")}発走　${l(e.course||"")}</span></div>
    <div class="f-name">${l(e.name)}</div>
    <div class="f-foot">${t}</div>
    <div class="f-cta"><span>${e.predictionCount?`${e.predictionCount}人が予想中`:"まだ誰も予想していません"}</span>
      <span class="f-btn">${e.hasResult?"結果を見る":e.mine?"予想を見直す":"予想する"} →</span></div>
  </a>`}function ut(e,t){let s=new Date(`${e.date}T12:00:00+09:00`),a=Math.round((s-new Date(`${t}T12:00:00+09:00`))/864e5);return`<a class="ahead-card g-${l(e.grade)}" href="#/r/${e.id}">
    <div class="ah-date"><b>${s.getMonth()+1}/${s.getDate()}</b><span>(${Me[s.getDay()]})</span><i>あと${a}日</i></div>
    <div class="ah-main">
      <div class="ah-name">${le(e.grade)}${l(e.name)}</div>
      <div class="ah-meta">${l(e.venue||"")}${e.raceNo}R${e.course?`・${l(e.course)}`:""}${e.headcount?`・${e.drawFixed?"":"登録"}${e.headcount}頭`:""}</div>
    </div>
    <div class="ah-side ${e.mine?"mine":""}">${e.mine?"予想済":e.predictionCount?`<b>${e.predictionCount}</b>人`:"予想する"}</div>
  </a>`}function pt(e){let t=e.hasResult?`<span class="pay ${oe(e.topPay)}">${e.topPay?q(e.topPay):"確定"}</span><small>${e.topPay?"3連単":""}</small>`:`<b>${e.predictionCount}</b><small>人が予想</small>`,s=e.hasResult&&e.winner?`1着 ${l(e.winner)}`:`${l(e.startTime||"")}　${l(e.course||"")}${e.headcount?`　${e.headcount}頭`:""}`;return`<a class="race-item ${Y(e.grade)<=3?`ri-${l(e.grade)}`:""}" href="#/r/${e.id}">
    <div class="race-no ${e.mine?"mine":""}" ${e.mine?'title="予想済み"':""}>${e.raceNo}R</div>
    <div class="ri-main"><div class="race-name">${le(e.grade)}${l(e.name)}</div><div class="race-meta">${s}</div></div>
    <div class="ri-side">${t}</div>
  </a>`}var J=["◎","○","▲","△","☆","✓"],re={card:'<path d="M4 5h16M4 10h16M4 15h16M4 20h10"/>',all:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.2c3 .2 5 2.5 5 5.8"/>',result:'<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4v1.5A3.5 3.5 0 0 0 7.5 11M17 6h3v1.5a3.5 3.5 0 0 1-3.5 3.5M12 14v4M8.5 20.5h7"/>',talk:'<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 3.5V17A2.5 2.5 0 0 1 4 14.5z"/>'},de=(e,t,s,a)=>`<button data-tab="${e}">
  <span class="tab-ico"><svg viewBox="0 0 24 24" aria-hidden="true">${s}</svg>${a?`<span class="cnt">${a}</span>`:""}</span>
  <span class="tab-label">${t}</span></button>`;async function we(e,t){var f,M,h,i,m,r,v;Q("home");let s=L,a=await ee(`/api/races/${e}`),n=a.sameDay||(await ee(`/api/races?date=${a.race.date}`)).races;if(s!==L)return;let o=n.filter(k=>k.venue===a.race.venue).sort((k,T)=>k.raceNo-T.raceNo),c=o.findIndex(k=>k.id===e),p=o[c-1],b=o[c+1],{race:u,started:g}=a;document.getElementById("page-title").textContent=`${u.venue}${u.raceNo}R`;let E=a.predictions.find(k=>k.user.id===x.me.id),I={marks:{...(E==null?void 0:E.marks)||{}},tickets:((E==null?void 0:E.tickets)||[]).map(({type:k,mode:T,cols:A,amount:N})=>({type:k,mode:T,cols:A,amount:N})),comment:(E==null?void 0:E.comment)||""};x.savedOnce=!!E;let $=g&&!x.me.isAdmin;t||(t=(f=u.result)!=null&&f.confirmed?"result":"card");let w=u.entries||[],R=(M=u.result)!=null&&M.confirmed?'<span class="status closed">確定</span>':g?'<span class="status closed">発走済み・結果待ち</span>':u.postAt?`<span class="status">${Ue(u.postAt)}（${ue(u.postAt)}締切）</span>`:"";_.innerHTML=`
    <nav class="subnav" aria-label="レースの移動">
      <a class="back-pill" href="#/d/${u.date}"><span aria-hidden="true">‹</span>${He(u.date)} ${l(u.venue)}</a>
      <span class="race-step">
        ${p?`<a href="#/r/${p.id}" aria-label="前のレース">‹ ${p.raceNo}R</a>`:'<span class="off">‹</span>'}
        <b>${u.raceNo}R</b>
        ${b?`<a href="#/r/${b.id}" aria-label="次のレース">${b.raceNo}R ›</a>`:'<span class="off">›</span>'}
      </span>
    </nav>
    <div class="card race-head hero ${Y(u.grade)<=3?`hero-${l(u.grade)}`:""}">
      <a class="src-link" href="${l(u.sourceUrl)}" target="_blank" rel="noopener">元のページ ↗</a>
      ${u.grade?`<span class="hero-grade">${l(u.grade)}</span>`:""}<h1><small>${l(u.venue)}${u.raceNo}R</small>${l(u.name)}</h1>
      <div class="facts">${[u.startTime&&`${u.startTime}発走`,u.course,u.headcount&&`${u.headcount}頭`,(u.weather||u.baba)&&[u.weather,u.baba&&`馬場${u.baba}`].filter(Boolean).join("・")].filter(Boolean).map(k=>`<span>${l(k)}</span>`).join("")}</div>
      ${u.conditions?`<div class="sub small">${l(u.conditions)}</div>`:""}
      ${gt(u,g)}
      ${R}
      ${w.length&&!fe(w)?'<span class="status predraw">枠順未確定・出走予定馬</span>':""}
      ${u.oddsUpdatedAt&&!((h=u.result)!=null&&h.confirmed)?`<span class="odds-at">オッズ ${ue(u.oddsUpdatedAt)}更新</span>`:""}
    </div>
    <div class="tabs" id="tabs" style="--n:${(m=(i=u.result)==null?void 0:i.order)!=null&&m.length?4:3}">
      ${de("card","出馬表",re.card)}
      ${de("all","みんな",re.all,a.predictions.length+a.hiddenCount)}
      ${(v=(r=u.result)==null?void 0:r.order)!=null&&v.length?de("result","結果",re.result):""}
      ${de("talk","コメント",re.talk,a.comments.length)}
    </div>
    <div id="pane"></div>`;let S={card:()=>Ee(a,I,$),all:()=>Tt(a),result:()=>It(a),talk:()=>Rt(a)},d=k=>{S[k]||(k="card"),document.querySelectorAll("#tabs button").forEach(T=>T.classList.toggle("on",T.dataset.tab===k)),S[k](),G.set(`#/r/${e}/${k}`)};document.getElementById("tabs").onclick=k=>{var A;let T=(A=k.target.closest("[data-tab]"))==null?void 0:A.dataset.tab;T&&d(T)},d(t),Ie([b,p].filter(Boolean).map(k=>`/api/races/${k.id}`)),!w.length&&t==="card"&&document.getElementById("pane").insertAdjacentHTML("afterbegin",'<div class="notice">出馬表がまだ取得されていません。出走馬が決まると自動で表示されます。</div>')}function Je(e){return e.rank==null?"fx":e.rank<=3?`f${e.rank}`:e.rank<=5?"f4":"f9"}function $t(e){return e!=null&&e.length?`<span class="form" aria-label="近走の着順 ${e.map(t=>t.rankText||"-").join("、")}">${e.slice(0,5).map(t=>{var s;return`<i class="${Je(t)}">${(s=t.rank)!=null?s:l((t.rankText||"-").slice(0,1))}</i>`}).join("")}</span>`:'<span class="form none">近走なし</span>'}function ht(e){let[t,s,a]=e.split("-");return`${t===x.info.today.slice(0,4)?"":`${t.slice(2)}/`}${Number(s)}/${Number(a)}`}var se={horse:e=>`https://db.netkeiba.com/horse/${encodeURIComponent(e)}/`,pedigree:e=>`https://db.netkeiba.com/horse/ped/${encodeURIComponent(e)}/`,race:e=>`https://db.netkeiba.com/race/${encodeURIComponent(e)}/`,search:"https://db.netkeiba.com/?pid=horse_top"},bt=e=>`https://www.youtube.com/results?search_query=${encodeURIComponent(e)}`,ft=/(新馬|未勝利|勝クラス|オープン|以上|歳)$/,Ge=e=>!!e&&!ft.test(e.replace(/\s/g,""));function Fe({date:e,venue:t,name:s,raceNo:a}){let[n,o,c]=(e||"").split("-");return Ge(s)?`${n||""} ${s}`.trim():`${n?`${n}年${Number(o)}月${Number(c)}日`:""} ${t||""}${a?`${a}R`:""} ${s||""}`.trim()}var ne=(e,t,s="")=>`<a class="yt ${s}" href="${l(bt(e))}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 7.5v9l7.5-4.5z"/></svg>${t}</a>`,ve=(e,t,s="")=>`<a class="ext ${s}" href="${l(e)}" target="_blank" rel="noopener">${t}<span aria-hidden="true">↗</span></a>`;function gt(e,t){var n;let s=Number((e.date||"").slice(0,4)),a=[];return(t||(n=e.result)!=null&&n.confirmed)&&a.push(ne(Fe(e),"このレースの映像")),Ge(e.name)&&s&&(a.push(ne(`${s-1} ${e.name}`,`${s-1}年の${e.name}`)),a.push(ne(`${e.name} JRA`,"過去の映像を探す"))),a.length?`<div class="vid-links">${a.join("")}</div>`:""}function Oe(e){return`<div class="pr-links">${e.horseId?`${ve(se.horse(e.horseId),"全成績・プロフィール")}${ve(se.pedigree(e.horseId),"血統")}`:ve(se.search,"netkeiba で馬を探す")}${e.name?ne(`${e.name} 競馬`,"この馬の映像"):""}</div>`}function vt(e,t){return e!=null&&e.length?`<div class="hr-past">${e.map((s,a)=>{var n,o;return`
    <div class="pr">
      <span class="pr-rank ${Je(s)}"><b>${l(s.rankText||"-")}</b>${s.rank?"<small>着</small>":""}</span>
      <div class="pr-body">
        <div class="pr-l1"><span class="pr-when">${a===0?"前走":`${a+1}走前`}</span>${s.raceId?`<a class="one race-link" href="${l(se.race(s.raceId))}" target="_blank" rel="noopener">${l(s.race)}</a>`:`<b class="one">${l(s.race)}</b>`}${s.grade?le(s.grade):""}${s.date?ne(Fe({date:s.date,venue:s.venue,name:s.race,raceNo:s.raceId?Number(s.raceId.slice(-2)):null}),"映像","sm"):""}</div>
        <div class="pr-meta">${[`${ht(s.date)} ${l(s.venue)}`,l(s.course),s.baba&&l(s.baba),`${(n=s.headcount)!=null?n:"-"}頭${(o=s.umaban)!=null?o:"-"}番`,s.ninki&&`<b>${s.ninki}人気</b>`,l(`${s.jockey}${s.weight?` ${s.weight}`:""}`)].filter(Boolean).map(c=>`<span>${c}</span>`).join("")}</div>
        <div class="pr-meta">${[s.time&&`<b>${l(s.time)}</b>`,s.last3f&&`上がり<b>${l(s.last3f)}</b>`,s.passage&&`通過 ${l(s.passage)}`,s.bodyWeight&&l(s.bodyWeight),s.winner&&`${s.rank===1?"2着":"1着"} ${l(s.winner)}${s.margin?`（${l(s.margin)}）`:""}`].filter(Boolean).map(c=>`<span>${c}</span>`).join("")}</div>
      </div>
    </div>`}).join("")}${Oe(t)}</div>`:`<div class="hr-past"><p class="muted small">近走のデータがありません（初出走、またはまだ取得していません）。</p>${Oe(t)}</div>`}var xe={"◎":"m1","○":"m2","▲":"m3","△":"m4","☆":"m5","✓":"m6"},ie=e=>e?`<span class="mk ${xe[e]||""}">${e}</span>`:"";function yt(e){return e?J.filter(t=>e[t]).map(t=>`<span class="sm">${ie(t)}<b>${e[t]}</b></span>`).join(""):""}var kt={tansho:"1着",fukusho:"3着以内",wakuren:"1・2着の枠",umaren:"1・2着",wide:"3着内に2頭",umatan:"1着→2着",sanrenpuku:"1〜3着",sanrentan:"1→2→3着"};function je(e){let t=H[e.type],s=a=>a.join(",");return e.mode==="box"?`BOX ${s(e.cols[0]||[])}`:e.kind==="nagashi"?`軸${e.cols.slice(0,e.axis||1).map(a=>a[0]).join(t.ordered?"→":",")} → ${s(e.cols.at(-1)||[])}`:e.cols.every(a=>a.length===1)?e.cols.map(a=>a[0]).join(t.ordered?"→":"-"):e.cols.map(s).join(" / ")}function Le(e,t){var o,c,p;if((o=H[e.type])!=null&&o.frame)return"";let s=b=>{var u;return`${b}${((u=t.find(g=>g.umaban===b))==null?void 0:u.name)||""}`};if(e.kind==="nagashi"){let u=`軸 ${e.cols.slice(0,e.axis||1).map(g=>s(g[0])).join((c=H[e.type])!=null&&c.ordered?"→":"・")} → 相手 ${(e.cols.at(-1)||[]).map(s).join("・")}`;return u.length>120?`${u.slice(0,120)}…`:u}let n=e.cols.map(b=>b.map(s).join("・")).join((p=H[e.type])!=null&&p.ordered&&e.mode!=="box"?" → ":" ／ ");return n.length>120?`${n.slice(0,120)}…`:n}function Ee(e,t,s){var h,i,m;let{race:a,markSummary:n}=e,o=a.entries||[],c=document.getElementById("pane"),p=x.info.uniqueMarks,b=(h=x.openPast||(x.openPast={}))[i=a.id]||(h[i]=new Set),u=x.entrySort||"umaban",g=fe(o),E=[...o].sort((r,v)=>{var k,T;return u==="ninki"?r.scratched-v.scratched||(r.ninki||99)-(v.ninki||99):((k=r.umaban)!=null?k:99)-((T=v.umaban)!=null?T:99)}),I=Math.max(...o.filter(r=>r.odds>0).map(r=>1/r.odds),0),$=r=>r.odds>0&&I?Math.max(4,Math.round(100/r.odds/(100*I)*100)):0,w=E.map(r=>{var A,N,C;let v=be(r),k=yt(n[v]),T=r.ninki&&r.ninki<=3?`pop pop${r.ninki}`:"pop";return`
    <div class="hr ${r.scratched?"scratched":""} ${t.marks[v]?"marked":""} ${b.has(v)?"open":""}" data-row="${l(v)}" tabindex="0" role="button" aria-expanded="${b.has(v)}" aria-label="${l(r.name)}の近走を${b.has(v)?"閉じる":"見る"}">
      ${r.umaban!=null?`<div class="hr-num w${r.waku}"><span class="hr-waku">${(A=r.waku)!=null?A:""}枠</span><b>${r.umaban}</b></div>`:'<div class="hr-num w0 tbd"><span class="hr-waku">枠順</span><b>未定</b></div>'}
      <div class="hr-main">
        <div class="hr-name"><span class="one">${l(r.name)}</span>${r.scratched?'<span class="tag-x">取消</span>':""}</div>
        <div class="hr-sub one">${l(r.sexAge)}・${(N=r.weight)!=null?N:"-"}kg・<b>${l(r.jockey)}</b><span class="hide-sm">・${l(r.trainer)}・${l(r.bodyWeight||"")}</span></div>
        <div class="hr-foot">${$t(r.past)}${k?`<span class="summary-marks">${k}</span>`:""}</div>
      </div>
      ${!g&&r.odds==null?"":`<div class="hr-odds"><b>${(C=r.odds)!=null?C:"-"}</b><span class="${T}">${r.ninki?`${r.ninki}人気`:"—"}</span><span class="bar"><i style="width:${$(r)}%"></i></span></div>`}
      <button class="mark-btn ${xe[t.marks[v]]||""}" data-key="${l(v)}" ${s||r.scratched?"disabled":""} aria-label="${l(r.name)}の印">${t.marks[v]||""}</button>
    </div>
    ${b.has(v)?vt(r.past,r):""}`}).join("");c.innerHTML=`
    ${o.length?`<div class="card entry-card ${g?"":"predraw"}">
      <div class="entry-head">
        <div><b>${g?"出走":"出走予定"} ${o.filter(r=>!r.scratched).length}頭</b><span class="legend">${J.map(ie).join("")}</span></div>
        <div class="seg" role="group" aria-label="並び順">
          <button data-sort="umaban" class="${u==="umaban"?"on":""}">馬番順</button>
          <button data-sort="ninki" class="${u==="ninki"?"on":""}">人気順</button>
        </div>
      </div>
      ${g?"":'<div class="predraw-note"><b>枠順が決まる前の出走予定馬です</b>印はもう付けられます。枠順が決まると、付けた印はそのまま馬番に引き継がれます。買い目は枠順確定後に作れます。</div>'}
      <div class="hr-list">${w}</div>
      <p class="hint">右の丸をタップすると印が ${J.join("→")}→なし と変わります（${p.join("")}は1頭ずつ）。馬の行をタップすると近5走が開きます。バーは単勝オッズから見た人気の強さです。</p>
    </div>`:""}
    <div class="card">
      <h2>🎫 買い目</h2>
      <ul class="ticket-list" id="tickets"></ul>
      ${s?"":'<div id="builder"></div>'}
      <label class="field"><span>見解・コメント</span><textarea id="comment" maxlength="1000" ${s?"disabled":""} placeholder="狙い、展開予想など">${l(t.comment)}</textarea></label>
      ${s?'<p class="muted small">発走時刻を過ぎたので変更できません。</p>':'<p class="muted small t-total" id="grand"></p>'}
    </div>
    ${s?"":`<div class="save-dock" id="save-dock">
      <div class="sd-info"><b id="sd-state"></b><small id="sd-sum"></small></div>
      <button class="btn primary big" id="save">予想を保存</button>
    </div>`}`;function R(){var A;let r=document.getElementById("sd-state");if(!r)return;let v=Object.keys(t.marks).length,k=t.tickets.reduce((N,C)=>N+Z(C).length,0),T=t.tickets.reduce((N,C)=>N+Z(C).length*C.amount,0);r.textContent=x.dirty?"● 未保存の変更があります":x.savedOnce?"✓ 保存済み":"まだ保存していません",r.className=x.dirty?"dirty":x.savedOnce?"saved":"",document.getElementById("sd-sum").textContent=`印 ${v}頭${k?`・買い目 ${k}点 ${q(T)}`:""}・コメント${(((A=document.getElementById("comment"))==null?void 0:A.value)||t.comment).trim()?"あり":"なし"}`}function S(){x.dirty=!0,R()}c.querySelectorAll(".hr[data-row]").forEach(r=>{let v=k=>{var N,C;if(k.target.closest(".mark-btn"))return;let T=r.dataset.row;b.has(T)?b.delete(T):b.add(T),t.comment=(C=(N=document.getElementById("comment"))==null?void 0:N.value)!=null?C:t.comment;let A=window.scrollY;Ee(e,t,s),window.scrollTo(0,A)};r.addEventListener("click",v),r.addEventListener("keydown",k=>{(k.key==="Enter"||k.key===" ")&&k.target===r&&(k.preventDefault(),v(k))})}),c.querySelectorAll("[data-sort]").forEach(r=>{r.onclick=()=>{var v,k;t.comment=(k=(v=document.getElementById("comment"))==null?void 0:v.value)!=null?k:t.comment,x.entrySort=r.dataset.sort,Ee(e,t,s)}}),c.querySelectorAll(".mark-btn").forEach(r=>{r.onclick=()=>{var T;let v=r.dataset.key;S();let k=J.indexOf(t.marks[v]);for(;;){k++;let A=J[k];if(!A){delete t.marks[v];break}if(!(p.includes(A)&&Object.entries(t.marks).some(([C,V])=>V===A&&C!==v))){t.marks[v]=A;break}}r.textContent=t.marks[v]||"",r.className=`mark-btn ${xe[t.marks[v]]||""}`,(T=r.closest(".hr"))==null||T.classList.toggle("marked",!!t.marks[v]),f()}});let d=()=>{let r=document.getElementById("tickets");r.innerHTML=t.tickets.length?t.tickets.map((T,A)=>{let N=Z(T).length;return`<li><span class="bt bt-${T.type}">${H[T.type].label}</span>
        <div class="t-main"><b class="one">${l(je(T))}</b><div class="t-names">${l(Le(T,o))}</div></div>
        <span class="t-side"><span class="num">${N}点×${T.amount}円</span></span>
        ${s?"":`<button class="icon-btn" data-del="${A}" aria-label="削除">×</button>`}</li>`}).join(""):'<li class="empty">まだ買い目がありません。下で券種と馬を選んで追加してください。</li>',r.querySelectorAll("[data-del]").forEach(T=>{T.onclick=()=>{S(),t.tickets.splice(Number(T.dataset.del),1),d()}});let v=t.tickets.reduce((T,A)=>T+Z(A).length*A.amount,0),k=document.getElementById("grand");k&&(k.innerHTML=t.tickets.length?`買い目の合計 <b>${q(v)}</b>`:""),R()};function f(){let r=document.getElementById("builder");r&&(r.innerHTML=`<button class="btn accent big add-open" id="open-wizard" ${g?"":"disabled"}>＋ 買い目を追加</button>
      ${o.length&&!g?'<p class="muted small center">買い目は枠順が決まってから作れます</p>':""}`,r.querySelector("#open-wizard").onclick=()=>xt(o,t,v=>{S(),t.tickets.push(v),d(),P("買い目に追加しました（下の「予想を保存」で保存されます）")}))}d(),f(),(m=document.getElementById("comment"))==null||m.addEventListener("input",()=>S());let M=document.getElementById("save");M&&(M.onclick=async()=>{t.comment=document.getElementById("comment").value;let r=L;try{await z(M,()=>X("予想を保存しています…",()=>O(`/api/races/${a.id}/prediction`,{method:"PUT",body:t}),"予想を保存しました")),x.dirty=!1,x.savedOnce=!0,R(),r===L&&G.go(`#/r/${a.id}/all`)}catch(v){P(v.message)}})}var wt={normal:{label:"通常",hint:"1頭ずつ選ぶ"},nagashi:{label:"ながし",hint:"軸から相手へ"},box:{label:"ボックス",hint:"選んだ馬の全組み合わせ"},formation:{label:"フォーメーション",hint:"着順ごとに複数選ぶ"}};function xt(e,t,s){let a={step:0,type:null,method:null,sel:{p0:[],p1:[],p2:[],axis:[],partners:[],box:[]},amount:100},n=document.createElement("div");n.className="sheet-back",n.innerHTML='<div class="sheet" role="dialog" aria-modal="true" aria-label="買い目を追加"></div>',document.body.appendChild(n),document.body.classList.add("lock");let o=n.firstElementChild,c=()=>{n.remove(),document.body.classList.remove("lock"),document.removeEventListener("keydown",p)},p=d=>{d.key==="Escape"&&c()};document.addEventListener("keydown",p),n.addEventListener("click",d=>{d.target===n&&c()});let b=()=>H[a.type],u=d=>b().ordered?`${d+1}着`:`${d+1}頭目`,g=()=>b().picks===3&&!b().ordered?2:1;function E(){let d=[{id:"type",label:"券種"}];if(!a.type)return[...d,{id:"dummy",label:"馬"},{id:"amount",label:"金額"}];let f=b().picks;if(f===1)d.push({id:"p0",label:"馬",multi:!0});else{if(d.push({id:"method",label:"方式"}),a.method==="normal")for(let M=0;M<f;M++)d.push({id:`p${M}`,label:u(M),multi:!1});if(a.method==="formation")for(let M=0;M<f;M++)d.push({id:`p${M}`,label:u(M),multi:!0});a.method==="nagashi"&&d.push({id:"axis",label:b().ordered?"1着(軸)":"軸",multi:g()>1,max:g()},{id:"partners",label:"相手",multi:!0}),a.method==="box"&&d.push({id:"box",label:"馬",multi:!0}),a.method||d.push({id:"dummy",label:"馬"})}return d.push({id:"amount",label:"金額"}),d}function I(){if(!a.type)return null;let d=b().picks,f=a.sel,M;if(d===1)M={mode:"form",cols:[f.p0]};else if(a.method==="box")M={mode:"box",kind:"box",cols:[f.box]};else if(a.method==="nagashi"){let i=f.axis,m=d===2?[[i[0]],f.partners]:i.length===2?[[i[0]],[i[1]],f.partners]:[[i[0]],f.partners,f.partners];M={mode:"form",kind:"nagashi",axis:i.length,cols:m}}else if(a.method)M={mode:"form",kind:a.method,cols:[f.p0,f.p1,f.p2].slice(0,d)};else return null;if(M.cols.some(i=>!i.length||i.includes(void 0)))return{...M,type:a.type,amount:a.amount,points:0};let h={...M,type:a.type,amount:a.amount,cols:M.cols.map(i=>[...i].sort((m,r)=>m-r))};return a.method==="normal"&&(h.cols=M.cols.map(i=>[...i])),{...h,points:Z(h).length}}function $(){return b().frame?[...new Set(e.map(d=>d.waku))].filter(Boolean).sort((d,f)=>d-f).map(d=>({n:d,waku:d,label:d,name:`${d}枠`,sub:e.filter(f=>f.waku===d).map(f=>`${f.umaban}${f.name}`).join("・")})):e.filter(d=>!d.scratched).map(d=>({n:d.umaban,waku:d.waku,label:d.umaban,name:d.name,sub:`${d.sexAge} ${d.jockey}`,odds:d.odds,ninki:d.ninki,mark:t.marks[d.umaban]}))}function w(d){return a.method==="normal"?["p0","p1","p2"].filter(f=>f!==d).flatMap(f=>a.sel[f]):d==="partners"?a.sel.axis:[]}function R(d){var f;return d.id==="type"?!!a.type:d.id==="method"?!!a.method:d.id==="box"?a.sel.box.length>=(b().frame?1:b().picks):d.id==="amount"?(((f=I())==null?void 0:f.points)||0)>0:a.sel[d.id]?a.sel[d.id].length>0:!1}function S(){var N,C,V,ae,B;let d=E(),f=d[a.step],M=I(),h=(M==null?void 0:M.points)||0,i="";if(f.id==="type")i=`<p class="w-q">どの券種を買いますか？</p>
        <div class="bet-types big">${Object.entries(H).map(([y,j])=>`
          <button data-type="${y}" class="bt-tile bt-${y} ${a.type===y?"on":""}" aria-pressed="${a.type===y}"><b>${j.label}</b><small>${kt[y]}</small></button>`).join("")}</div>`;else if(f.id==="method"){let y=Object.entries(wt);i=`<p class="w-q">${b().label}の買い方を選んでください</p>
        <div class="methods">${y.map(([j,K])=>`<button data-method="${j}" class="method ${a.method===j?"on":""}" aria-pressed="${a.method===j}">
          <b>${K.label}</b><small>${j==="nagashi"?b().ordered?"1着を軸に相手へ":`軸${g()>1?"1〜2頭":"1頭"}から相手へ`:K.hint}</small></button>`).join("")}</div>`}else if(f.id==="amount"){let y=Le(M,e);i=`<p class="w-q">1点あたりの金額</p>
        <div class="amount-big">
          <button data-step="-100" aria-label="100円減らす">−</button>
          <label><input type="number" id="w-amount" min="100" step="100" value="${a.amount}" inputmode="numeric"><span>円</span></label>
          <button data-step="100" aria-label="100円増やす">＋</button>
        </div>
        <div class="quick">${[100,200,500,1e3,3e3,5e3].map(j=>`<button class="chip ${a.amount===j?"on":""}" data-amt="${j}">${j.toLocaleString()}円</button>`).join("")}</div>
        <div class="w-summary">
          <div><span class="bt bt-${a.type}">${b().label}</span><b>${l(je(M))}</b></div>
          ${y?`<div class="t-names">${l(y)}</div>`:""}
          <div class="w-total"><span>${h}点 × ${a.amount.toLocaleString()}円</span><b>${q(h*a.amount)}</b></div>
        </div>`}else{let y=a.sel[f.id],j=w(f.id),K=$().filter(D=>D.mark&&!j.includes(D.n));i=`<div class="w-qrow"><p class="w-q">${f.id==="axis"?`軸にする馬を選んでください${f.max>1?"（1〜2頭）":""}`:f.id==="partners"?"相手の馬を選んでください（複数可）":f.id==="box"?`ボックスにする${b().frame?"枠":"馬"}を選んでください（${b().frame?1:b().picks}頭以上）`:`${f.label}の${b().frame?"枠":"馬"}を選んでください${f.multi?"（複数可）":""}`}</p>
          ${f.multi&&K.length?'<button class="btn small" id="w-marks">印の馬</button>':""}
          ${f.multi&&f.id!=="axis"?`<button class="btn small" id="w-all">${y.length?"解除":"全部"}</button>`:""}</div>
        <div class="pick-list">${$().map(D=>{let qe=y.includes(D.n),Ze=j.includes(D.n);return`<button class="pick-row ${qe?"on":""}" data-n="${D.n}" ${Ze?"disabled":""} aria-pressed="${qe}">
            <span class="uma w${D.waku}">${D.label}</span>
            <span class="pr-main"><span class="pr-name">${D.mark?ie(D.mark):""}${l(D.name)}</span><span class="pr-sub">${l(D.sub)}</span></span>
            ${D.odds!=null?`<span class="pr-odds"><b>${D.odds}</b><small>${D.ninki?`${D.ninki}人気`:""}</small></span>`:""}
            <span class="pr-check ${f.multi?"":"radio"}"></span>
          </button>`}).join("")}</div>`}let m=a.step===d.length-1,v=o.dataset.step===`${a.step}:${f.id}`&&(C=(N=o.querySelector(".sheet-body"))==null?void 0:N.scrollTop)!=null?C:0;o.dataset.step=`${a.step}:${f.id}`,o.innerHTML=`
      <div class="sheet-head">
        <button class="icon-btn" id="w-close" aria-label="閉じる">×</button>
        <b>買い目を追加</b>
        <span class="w-pts">${a.type&&f.id!=="type"?`${b().label} ${h}点`:""}</span>
      </div>
      <ol class="w-steps">${d.map((y,j)=>`<li class="${j===a.step?"now":j<a.step?"done":""}">${l(y.label)}</li>`).join("")}</ol>
      <div class="sheet-body">${i}</div>
      <div class="sheet-foot">
        <button class="btn" id="w-back">${a.step===0?"やめる":"← 戻る"}</button>
        <button class="btn ${m?"accent":"primary"} grow" id="w-next" ${R(f)?"":"disabled"}>${m?`買い目に追加（${q(h*a.amount)}）`:"次へ →"}</button>
      </div>`,o.querySelector(".sheet-body").scrollTop=v;let k=y=>{a.step+=y,S()};o.querySelector("#w-close").onclick=c,o.querySelector("#w-back").onclick=()=>a.step===0?c():k(-1),o.querySelector("#w-next").onclick=()=>{if(!m)return k(1);let y=I();delete y.points,s(y),c()},o.querySelectorAll("[data-type]").forEach(y=>{y.onclick=()=>{a.type!==y.dataset.type&&(a.type=y.dataset.type,a.method=H[a.type].picks===1?null:a.method,Object.keys(a.sel).forEach(j=>{a.sel[j]=[]})),S()}}),o.querySelectorAll("[data-method]").forEach(y=>{y.onclick=()=>{a.method!==y.dataset.method&&(a.method=y.dataset.method,Object.keys(a.sel).forEach(j=>{a.sel[j]=[]})),S()}}),o.querySelectorAll(".pick-row").forEach(y=>{y.onclick=()=>{let j=Number(y.dataset.n),K=a.sel[f.id],ce=K.indexOf(j);f.multi?ce>=0?K.splice(ce,1):(!f.max||K.length<f.max||K.shift(),K.push(j)):a.sel[f.id]=ce>=0?[]:[j],S()}});let T=f.id?w(f.id):[];(V=o.querySelector("#w-marks"))==null||V.addEventListener("click",()=>{a.sel[f.id]=$().filter(y=>y.mark&&!T.includes(y.n)).map(y=>y.n),S()}),(ae=o.querySelector("#w-all"))==null||ae.addEventListener("click",()=>{a.sel[f.id]=a.sel[f.id].length?[]:$().filter(y=>!T.includes(y.n)).map(y=>y.n),S()});let A=y=>{a.amount=Math.min(1e5,Math.max(100,Math.round(Number(y)/100)*100||100)),S()};(B=o.querySelector("#w-amount"))==null||B.addEventListener("change",y=>A(y.target.value)),o.querySelectorAll("[data-step]").forEach(y=>{y.onclick=()=>A(a.amount+Number(y.dataset.step))}),o.querySelectorAll("[data-amt]").forEach(y=>{y.onclick=()=>A(y.dataset.amt)})}S()}var Et={"◎":5,"○":4,"▲":3,"△":2,"☆":1,"✓":1},_e=["#ffd23f","#3fa9f5","#ff4f8b","#12b76a","#9b6bff","#ff9f1c"],St=["#ffd23f","#3fa9f5","#ff4f8b","#12b76a","#9b6bff","#ff9f1c","#00b8d9","#e8590c","#495057"],te=(e="")=>{if(e&&typeof e=="object"){if(e.color)return e.color;e=e.id||e.userId||""}return _e[[...String(e)].reduce((t,s)=>t+s.charCodeAt(0),0)%_e.length]};function Tt(e){var d,f,M;let{race:t}=e,s=h=>{var i;return(i=t.entries)==null?void 0:i.find(m=>be(m)===String(h))},a=h=>{var i,m,r;return(r=(m=(i=t.result)==null?void 0:i.order)==null?void 0:m.find(v=>v.umaban===Number(h)))==null?void 0:r.rank},n=h=>{let i=a(h);return i?`<em class="rank r${Math.min(i,4)}">${i}着</em>`:""},o=h=>{var m;let i=s(h);return(i==null?void 0:i.umaban)!=null?`<span class="uma w${(m=i.waku)!=null?m:""}">${i.umaban}</span>`:'<span class="uma w0 tbd">未</span>'},c=document.getElementById("pane"),p=e.predictions.some(h=>h.settled),b=[...e.predictions].sort((h,i)=>{var m,r;return(p?i.ret-i.invest-(h.ret-h.invest):0)||(((m=h.user)==null?void 0:m.id)===x.me.id?-1:((r=i.user)==null?void 0:r.id)===x.me.id?1:0)||String(i.updatedAt).localeCompare(String(h.updatedAt))}),u={};for(let h of e.predictions)for(let[i,m]of Object.entries(h.marks||{}))u[i]||(u[i]={n:i,pt:0,marks:[]}),u[i].pt+=Et[m]||0,u[i].marks.push({m,who:((d=h.user)==null?void 0:d.name)||""});let g=Object.values(u).sort((h,i)=>i.pt-h.pt).slice(0,5),E=((f=g[0])==null?void 0:f.pt)||1,I=e.predictions.reduce((h,i)=>h+(i.invest||0),0),$=e.predictions.reduce((h,i)=>h+(i.ret||0),0),w=e.predictions.filter(h=>h.settled&&h.ret>0).length,R=g.length?`
    <section class="card consensus">
      <div class="cs-head"><h2>みんなの評価</h2>
        <span class="cs-stats">${e.predictions.length}人${p?`・的中${w}人・払戻計 ${q($)}`:I?`・購入計 ${q(I)}`:""}</span></div>
      <ol class="cs-list">${g.map((h,i)=>{var m;return`
        <li class="${i===0?"first":""}">
          <span class="cs-no">${i+1}</span>
          ${o(h.n)}
          <span class="cs-main">
            <span class="cs-name"><b class="one">${l(((m=s(h.n))==null?void 0:m.name)||"")}</b>${n(h.n)}</span>
            <span class="cs-bar"><i style="width:${Math.round(h.pt/E*100)}%"></i></span>
          </span>
          <span class="cs-marks">${h.marks.sort((r,v)=>J.indexOf(r.m)-J.indexOf(v.m)).map(r=>`<span title="${l(r.who)}">${ie(r.m)}</span>`).join("")}</span>
          <b class="cs-pt">${h.pt}<small>pt</small></b>
        </li>`}).join("")}</ol>
      <p class="hint">◎5・○4・▲3・△2・☆✓1 で合計した点数です。</p>
    </section>`:"",S=b.map(h=>{var T,A,N,C,V,ae;let i=Object.entries(h.marks||{}).sort((B,y)=>J.indexOf(B[1])-J.indexOf(y[1])),m=h.settled?h.ret-h.invest:null,r=((T=h.user)==null?void 0:T.id)===x.me.id,v=h.settled&&h.ret>0,k=Math.max(0,...h.tickets.flatMap(B=>(B.hits||[]).map(y=>y.pay)));return`<article class="card member ${r?"mine":""} ${v?"hit":""}">
      <header class="m-head">
        <a class="m-avatar" href="#/u/${(A=h.user)==null?void 0:A.id}" style="background:${te(h.user)}" aria-label="${l((N=h.user)==null?void 0:N.name)}さんのページ">${l((((C=h.user)==null?void 0:C.name)||"?").slice(0,1))}</a>
        <span class="m-who"><b class="one"><a class="who-link" href="#/u/${(V=h.user)==null?void 0:V.id}">${l((ae=h.user)==null?void 0:ae.name)}</a>${r?'<span class="you">あなた</span>':""}</b><small>${ue(h.updatedAt)} 更新</small></span>
        ${v?`<span class="stamp ${oe(k)}">的中</span>`:""}
        <span class="m-money">${h.settled&&h.tickets.length?`<b class="${m>0?"plus":m<0?"minus":""}">${m>0?"+":""}${q(m)}</b><small>払戻 ${q(h.ret)} / ${q(h.invest)}</small>`:h.tickets.length?`<b>${q(h.invest)}</b><small>${h.tickets.reduce((B,y)=>B+(y.points||0),0)}点</small>`:"<small>買い目なし</small>"}</span>
      </header>
      ${i.length?`<ul class="m-marks">${i.map(([B,y])=>{var j;return`<li>${ie(y)}${o(B)}<span class="one">${l(((j=s(B))==null?void 0:j.name)||"")}</span>${n(B)}</li>`}).join("")}</ul>`:""}
      ${h.tickets.length?`<ul class="ticket-list">${h.tickets.map(B=>`<li class="${B.ret>0?"hit":""}"><span class="bt bt-${B.type}">${H[B.type].label}</span>
        <div class="t-main"><b class="one">${l(je(B))}</b><div class="t-names">${l(Le(B,t.entries||[]))}</div></div>
        <span class="t-side"><span class="num">${B.points}点×${B.amount}円</span>${B.ret>0?`<span class="pay ${oe(Math.max(...B.hits.map(y=>y.pay)))}">${q(B.ret)}</span>`:""}</span></li>`).join("")}</ul>`:""}
      ${h.comment?`<blockquote class="m-comment">${l(h.comment)}</blockquote>`:""}
    </article>`}).join("");c.innerHTML=`
    ${e.hiddenCount?`<div class="locked"><span class="lock-ico" aria-hidden="true"></span><div><b>あと${e.hiddenCount}人の予想は非公開</b><small>自分の予想を保存するか、発走時刻になると見られます。</small></div>
      ${e.started?"":'<button class="btn primary small" id="go-card">予想する</button>'}</div>`:""}
    ${R}
    ${S||'<div class="card muted">まだ見られる予想がありません。</div>'}`,(M=c.querySelector("#go-card"))==null||M.addEventListener("click",()=>document.querySelector('#tabs [data-tab="card"]').click())}var Mt={tansho:"単勝",fukusho:"複勝",wakuren:"枠連",umaren:"馬連",wide:"ワイド",umatan:"馬単",sanrenpuku:"3連複",sanrentan:"3連単"};function It(e){let t=e.race.result,s=document.getElementById("pane"),a=o=>o==="umatan"||o==="sanrentan",n=o=>{var c,p,b;return((c=t.order.find(u=>u.umaban===o))==null?void 0:c.waku)||((b=(p=e.race.entries)==null?void 0:p.find(u=>u.umaban===o))==null?void 0:b.waku)||""};s.innerHTML=`
    <div class="card table-scroll"><h2>着順</h2>
      <table class="list"><thead><tr><th>着</th><th>番</th><th>馬名</th><th class="hide-sm">騎手</th><th>タイム</th><th class="hide-sm">着差</th><th>人気</th><th style="text-align:right">単勝</th></tr></thead>
      <tbody>${t.order.map(o=>{var c,p;return`<tr><td><em class="rank r${Math.min(o.rank||4,4)}">${l(o.rankText||o.rank)}</em></td><td><span class="uma w${o.waku}">${o.umaban}</span></td><td class="horse">${(()=>{var u,g;let b=(g=(u=e.race.entries)==null?void 0:u.find(E=>E.umaban===o.umaban))==null?void 0:g.horseId;return b?`<a class="horse-link" href="${l(se.horse(b))}" target="_blank" rel="noopener">${l(o.name)}</a>`:l(o.name)})()}</td>
        <td class="hide-sm small">${l(o.jockey||"")}</td><td class="num small">${l(o.time||"")}</td><td class="hide-sm small">${l(o.margin||"")}</td>
        <td class="num">${(c=o.ninki)!=null?c:""}</td><td class="num" style="text-align:right">${(p=o.odds)!=null?p:""}</td></tr>`}).join("")}</tbody></table>
    </div>
    ${Object.keys(t.payouts||{}).length?`<div class="card"><h2>払戻</h2>
      <div class="payouts">${Object.entries(t.payouts).map(([o,c])=>`
        <div class="pay-row bt-${o} ${c.some(p=>p.pay>=1e4)?"is-man":""}">
          <span class="bt">${Mt[o]}</span>
          <div class="pay-list">${c.map(p=>`<div class="pay-item">
            <span class="combo">${p.combo.map(b=>`<span class="uma w${o==="wakuren"?b:n(b)}">${b}</span>`).join(`<i>${a(o)?"→":"-"}</i>`)}</span>
            <span class="pay-amt">${We(p.pay)}</span>
            <span class="muted small">${p.ninki?`${p.ninki}人気`:""}</span></div>`).join("")}</div>
        </div>`).join("")}</div>
      <p class="hint pay-legend"><span class="pay p2">1,000円〜</span><span class="pay p3">5,000円〜</span><span class="pay p4">10,000円〜（万馬券）</span></p>
    </div>`:'<div class="notice">払戻はまだ確定していません。</div>'}`}var At=["パドック","返し馬","馬場","オッズ","感想"];function Rt(e){var M,h,i;let t=document.getElementById("pane"),{race:s}=e,a=x.me.id,n=s.postAt?Date.parse(s.postAt):null,o=[...e.comments].sort((m,r)=>String(m.createdAt).localeCompare(String(r.createdAt))),c=(m,r)=>new Date(m).toLocaleString("ja-JP",{timeZone:"Asia/Tokyo",...r}),p=m=>c(m,{hour:"numeric",minute:"2-digit"}),b=m=>c(m,{month:"numeric",day:"numeric",weekday:"short"}),u="",g=null,E=null,I=!1;for(let m of o){let r=Date.parse(m.createdAt),v=b(m.createdAt);v!==E&&(u+=`<li class="tk-sep"><span>${v}</span></li>`,E=v,g=null),n&&!I&&r>=n&&(u+='<li class="tk-sep post"><span>発走</span></li>',I=!0,g=null);let k=m.userId===a,T=g===m.userId,A=/^【(.+?)】\s*/.exec(m.text),N=A?m.text.slice(A[0].length):m.text;u+=`<li class="tk ${k?"mine":""} ${T?"cont":""}">
      ${k?"":`<a class="tk-av" href="#/u/${m.userId}" style="background:${te(m.user||m.userId)}" aria-label="${l((M=m.user)==null?void 0:M.name)}さんのページ">${T?"":l((((h=m.user)==null?void 0:h.name)||"?").slice(0,1))}</a>`}
      <div class="tk-body">
        ${T||k?"":`<b class="tk-name">${l((i=m.user)==null?void 0:i.name)}</b>`}
        <div class="tk-row">
          <div class="tk-bubble" ${k||x.me.isAdmin?"data-can-del":""}>${A?`<span class="tk-tag">${l(A[1])}</span>`:""}${l(N)}</div>
          <span class="tk-meta">${k||x.me.isAdmin?`<button class="tk-del" data-del="${m.id}" aria-label="このコメントを削除"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12"/></svg></button>`:""}<time>${p(m.createdAt)}</time></span>
        </div>
      </div>
    </li>`,g=m.userId}t.innerHTML=`<div class="card talk">
    ${o.length?`<ul class="tk-list">${u}</ul>`:'<div class="tk-empty"><span class="tk-empty-ico" aria-hidden="true"></span><b>まだコメントがありません</b><small>パドックの気配や馬場のこと、気軽にどうぞ</small></div>'}
    <form id="cform" class="tk-form">
      <div class="tk-tags">${At.map(m=>`<button type="button" data-tag="${m}">${m}</button>`).join("")}</div>
      <div class="tk-input">
        <span class="tk-tag-sel" hidden></span>
        <textarea name="text" maxlength="500" rows="1" placeholder="コメントを書く" required></textarea>
        <button class="tk-send" aria-label="送信" disabled><svg viewBox="0 0 24 24" width="20" height="20"><path d="M3 20.5 21 12 3 3.5l2.5 7L15 12l-9.5 1.5z" fill="currentColor"/></svg></button>
      </div>
    </form>
  </div>`;let $=document.getElementById("cform"),w=$.text,R=$.querySelector(".tk-send"),S=$.querySelector(".tk-tag-sel"),d="",f=()=>{w.style.height="auto",w.style.height=`${Math.min(w.scrollHeight,140)}px`,R.disabled=!w.value.trim()};w.addEventListener("input",f),$.querySelectorAll("[data-tag]").forEach(m=>m.addEventListener("click",()=>{d=d===m.dataset.tag?"":m.dataset.tag,$.querySelectorAll("[data-tag]").forEach(r=>r.classList.toggle("on",r.dataset.tag===d)),S.hidden=!d,S.textContent=d,w.focus()})),$.onsubmit=async m=>{if(m.preventDefault(),!w.value.trim())return;let r=L;try{if(await z(R,()=>O(`/api/races/${s.id}/comments`,{method:"POST",body:{text:(d?`【${d}】`:"")+w.value.trim()}})),r!==L)return;await we(s.id,"talk");let v=document.querySelector(".tk-list li:last-child");v==null||v.scrollIntoView({block:"center"})}catch(v){P(v.message),R.disabled=!1}},t.querySelectorAll("[data-del]").forEach(m=>{m.onclick=async()=>{if(!await et("このコメントを削除しますか？","削除する"))return;let r=L;try{await X("削除しています…",()=>O(`/api/comments/${m.dataset.del}`,{method:"DELETE"}),"削除しました"),r===L&&we(s.id,"talk")}catch(v){P(v.message)}}})}var ye=[["recovery","回収率",e=>{var t;return(t=e.recovery)!=null?t:-1},e=>U(e.recovery)],["profit","収支",e=>e.profit,e=>`${e.profit>0?"+":""}${q(e.profit)}`],["hitRate","的中率",e=>{var t;return(t=e.hitRate)!=null?t:-1},e=>U(e.hitRate)],["honmei","◎勝率",e=>{var t;return(t=e.honmeiWinRate)!=null?t:-1},e=>U(e.honmeiWinRate)]];async function Ve(e="all"){Q("rank");let t=x.info.today,s=t.slice(0,7),a=t.slice(0,4),n=L,{rows:o}=await ee(`/api/ranking?period=${encodeURIComponent(e)}`);if(n!==L)return;let c=[["all","通算"],[a,`${a}年`],[s,`${Number(s.slice(5))}月`]],p=ye.some(i=>i[0]===x.rankSort)?x.rankSort:"recovery",[,b,u,g]=ye.find(i=>i[0]===p),E=[...o].sort((i,m)=>u(m)-u(i)||m.profit-i.profit),I=x.me.id,$=i=>i==null?"-":`${Math.round(i)}%`,w=(i,m="")=>`<a class="r-avatar ${m}" href="#/u/${i.userId}" style="background:${te(i)}" aria-label="${l(i.name)}さんのページ">${l((i.name||"?").slice(0,1))}</a>`,R=i=>`<span class="${i.profit>0?"plus":i.profit<0?"minus":""}">${i.profit>0?"+":""}${q(i.profit)}</span>`,S=[E[1],E[0],E[2]].map((i,m)=>{if(!i)return'<div class="pd-col empty"></div>';let r=[2,1,3][m];return`<div class="pd-col p${r} ${i.userId===I?"me":""}">
      ${r===1?'<span class="crown" aria-hidden="true"></span>':""}
      ${w(i)}
      <b class="pd-name one">${l(i.name)}</b>
      <span class="pd-val">${g(i)}</span>
      <div class="pd-stand"><span>${r}</span></div>
    </div>`}).join(""),d=o.filter(i=>i.bestPay>0).sort((i,m)=>m.bestPay-i.bestPay)[0],f=o.filter(i=>i.hitRaces>0).sort((i,m)=>m.hitRaces-i.hitRaces)[0],M=o.filter(i=>i.honmeiWin>0).sort((i,m)=>{var r,v;return m.honmeiWin-i.honmeiWin||((r=m.honmeiWinRate)!=null?r:0)-((v=i.honmeiWinRate)!=null?v:0)})[0],h=[d&&`<a class="hl ${oe(d.bestPay)}" href="${d.bestRace?`#/r/${d.bestRace.id}/all`:"#/rank"}"><small>最高払戻</small><b>${q(d.bestPay)}</b><span class="one">${l(d.name)}${d.bestRace?`・${l(d.bestRace.venue)}${d.bestRace.raceNo}R`:""}</span></a>`,f&&`<div class="hl"><small>的中数</small><b>${f.hitRaces}<em>回</em></b><span class="one">${l(f.name)}</span></div>`,M&&`<div class="hl"><small>◎的中</small><b>${M.honmeiWin}<em>回</em></b><span class="one">${l(M.name)}</span></div>`].filter(Boolean);_.innerHTML=`
    <div class="seg">${c.map(([i,m])=>`<a class="${i===e?"on":""}" href="#/rank/${i}">${m}</a>`).join("")}</div>
    ${o.length?`
    <section class="card podium-card">
      <div class="pc-head"><h2>ランキング</h2><span>${b}順</span></div>
      <div class="podium">${S}</div>
    </section>
    ${h.length?`<div class="hls">${h.join("")}</div>`:""}
    <section class="card">
      <div class="sort-tabs">${ye.map(([i,m])=>`<button class="${i===p?"on":""}" data-sort="${i}">${m}</button>`).join("")}</div>
      <ol class="rk-list">${E.map((i,m)=>{var r;return`<li class="${i.userId===I?"me":""} ${m<3?`t${m+1}`:""}">
        <span class="rk-no">${m+1}</span>
        ${w(i)}
        <span class="rk-main">
          <span class="rk-top"><a class="one who-link" href="#/u/${i.userId}"><b>${l(i.name)}</b></a>${i.userId===I?'<span class="you">あなた</span>':""}</span>
          <span class="rk-bar" title="回収率"><i style="width:${Math.min(100,((r=i.recovery)!=null?r:0)/2)}%"></i><s></s></span>
        </span>
        <span class="rk-val"><b>${g(i)}</b><small>${p==="profit"?`回収 ${U(i.recovery)}`:R(i)}</small></span>
        <span class="rk-stats"><span>${i.races}R</span><span>的中 ${$(i.hitRate)}</span><span>◎勝 ${$(i.honmeiWinRate)}</span><span>◎複 ${$(i.honmeiTop3Rate)}</span></span>
      </li>`}).join("")}</ol>
      <p class="hint">バーは回収率（縦線が100%）。回収率 = 払戻 ÷ 購入額、的中 = 買い目を入れたレースで払戻があった割合、◎勝・◎複 = ◎の馬が1着・3着以内だった割合。</p>
    </section>`:'<div class="card empty-rank"><b>まだランキングがありません</b><p class="muted">結果が確定したレースの予想がたまると表示されます。</p></div>'}`,_.querySelectorAll("[data-sort]").forEach(i=>i.addEventListener("click",()=>{x.rankSort=i.dataset.sort,Ve(e)}))}var Se="keiba-board-theme";function Ye(e=(()=>{try{return localStorage.getItem(Se)||"auto"}catch{return"auto"}})()){e==="auto"?delete document.documentElement.dataset.theme:document.documentElement.dataset.theme=e;for(let t of document.styleSheets){let s;try{s=t.cssRules}catch{continue}for(let a of s){if(!(a instanceof CSSMediaRule))continue;let n=a.__kbMedia||(/prefers-color-scheme:\s*dark/.test(a.media.mediaText)?a.media.mediaText:null);n&&(a.__kbMedia=n,a.media.mediaText=e==="dark"?"all":e==="light"?"not all":n)}}}Ye();var Te=e=>`${e>0?"+":e<0?"−":""}${Math.abs(e||0).toLocaleString("ja-JP")}円`,ze=e=>{let t=Math.abs(e||0),s=t>=1e4?`${(t/1e4).toFixed(t>=1e5?0:1).replace(/\.0$/,"")}万`:t.toLocaleString("ja-JP");return`${e>0?"+":e<0?"−":"±"}${s}`},jt=e=>{if(!e)return"";let t=new Date(e);return`${t.getFullYear()}年${t.getMonth()+1}月から参加`};function Lt(e){let t=Math.max(1,...e.map(a=>Math.abs(a.profit)));return`<div class="mchart" role="img" aria-label="月ごとの収支">${e.map(a=>{let n=Math.round(Math.abs(a.profit)/t*100),o=a.profit>0?"up":a.profit<0?"down":"zero",c=`${Number(a.month.slice(5))}月 ${a.races?`${Te(a.profit)}（${a.races}R・購入 ${q(a.invest)}・払戻 ${q(a.ret)}）`:"予想なし"}`;return`<div class="mc-col ${o}" tabindex="0" title="${l(c)}" aria-label="${l(c)}">
      <div class="mc-half up">${a.profit>0?`<i style="height:${n}%"></i>`:""}</div>
      <div class="mc-half down">${a.profit<0?`<i style="height:${n}%"></i>`:""}</div>
      <b>${a.races?ze(a.profit):"—"}</b><small>${Number(a.month.slice(5))}月</small>
    </div>`}).join("")}</div>`}async function pe(e){let t=e===x.me.id;Q(t?"me":"member");let s=L,a=await ee(`/api/users/${e}`);if(s!==L)return;let n=a.user;document.getElementById("page-title").textContent=t?"マイページ":`${n.name}さん`;let o=x.mpPeriod||"all",c=a.stats[o],p=te(n),b=[["収支",`<span class="${c.profit>0?"plus":c.profit<0?"minus":""}">${c.races?Te(c.profit):"—"}</span>`,c.races?`購入 ${q(c.invest)}・払戻 ${q(c.ret)}`:"結果が出た予想はまだありません","wide"],["回収率",U(c.recovery),"払戻 ÷ 購入"],["的中率",U(c.hitRate),c.ticketRaces?`${c.hitRaces}/${c.ticketRaces}レース`:""],["◎の勝率",U(c.honmeiWinRate),c.honmei?`${c.honmeiWin}/${c.honmei}回`:""],["◎の複勝率",U(c.honmeiTop3Rate),c.honmei?`${c.honmeiTop3}/${c.honmei}回`:""],["予想したレース",`${c.races}<em>R</em>`,"結果確定分"],["最高払戻",c.bestPay?q(c.bestPay):"—",c.bestRace?`${c.bestRace.venue}${c.bestRace.raceNo}R ${c.bestRace.name}`:"",c.bestRace?`#/r/${c.bestRace.id}/all`:""]],u=a.history.map($=>{let w=$.race,R=new Date(`${w.date}T12:00:00+09:00`),S=$.settled?$.tickets?`<b class="${$.ret-$.invest>0?"plus":$.ret-$.invest<0?"minus":""}">${Te($.ret-$.invest)}</b><small>${q($.invest)}→${q($.ret)}</small>`:"<small>印のみ</small>":`<small>${$.started?"結果待ち":"発走前"}</small>${$.tickets?`<small>${q($.invest)}</small>`:""}`,d=$.honmei?`<span class="mh-hon">◎ ${l($.honmei.name||`${$.honmei.umaban}番`)}${$.honmei.rank?`<i class="r${Math.min($.honmei.rank,4)}">${$.honmei.rank}着</i>`:""}</span>`:'<span class="mh-hon muted">◎なし</span>';return`<a class="mh-row" href="#/r/${w.id}/all">
      <span class="mh-date"><b>${R.getMonth()+1}/${R.getDate()}</b><small>${l(w.venue||"")}${w.raceNo}R</small></span>
      <span class="mh-main"><span class="mh-name one">${le(w.grade)}${l(w.name||"")}</span>${d}</span>
      <span class="mh-side">${$.hit?'<span class="stamp sm">的中</span>':""}${S}</span>
    </a>`}).join("");if(_.innerHTML=`
    ${t?"":'<a class="back-pill" href="#/members">‹ メンバー</a>'}
    <section class="card mp-head" style="--mc:${p}">
      <span class="mp-avatar" style="background:${p}">${l(n.name.slice(0,1))}</span>
      <div class="mp-id">
        <h1><span class="one">${l(n.name)}</span>${n.isAdmin?'<span class="badge">管理者</span>':""}${t?'<span class="you">あなた</span>':""}</h1>
        <p class="mp-bio">${n.bio?l(n.bio):t?'<span class="muted">下の「設定」でひとことを書けます</span>':""}</p>
        <small>${[jt(n.since),`予想 ${a.historyTotal+a.pending}件`,`コメント ${a.comments}件`].filter(Boolean).join("・")}</small>
      </div>
    </section>
    <div class="seg mp-seg">${[["all","全期間"],["year","今年"],["month","今月"]].map(([$,w])=>`<button class="${$===o?"on":""}" data-period="${$}">${w}</button>`).join("")}</div>
    <div class="mp-tiles">${b.map(([$,w,R,S])=>{let d=S&&S.startsWith("#")?"a":"div";return`<${d} class="mp-tile ${S==="wide"?"wide":""}" ${d==="a"?`href="${S}"`:""}><small>${$}</small><b>${w}</b>${R?`<span class="one">${l(R).replace(/&lt;\/?em&gt;/g,"")}</span>`:""}</${d}>`}).join("")}</div>
    <section class="card"><h2>月ごとの収支</h2>${Lt(a.monthly)}
      <p class="hint">結果が確定したレースの買い目の収支です。棒にふれると購入額・払戻額が出ます。</p></section>
    <section class="card"><h2>予想の履歴</h2>
      ${u?`<div class="mh-list">${u}</div>`:'<p class="muted">まだ予想がありません。</p>'}
      ${a.pending?`<p class="hint">ほかに発走前の予想が ${a.pending}件あります（発走すると見られます）。</p>`:""}
    </section>
    ${t?`<section class="card mp-settings"><h2>設定</h2>
      <form id="f-profile">
        <label class="field"><span>名前（ログインにも使います）</span><input name="name" maxlength="20" value="${l(n.name)}" required></label>
        <label class="field"><span>ひとこと</span><input name="bio" maxlength="60" value="${l(n.bio||"")}" placeholder="例: 穴党です。ダートが好き"></label>
        <div class="field"><span>アイコンの色</span><div class="swatches">${St.map($=>`<button type="button" class="sw ${$===(n.color||"")?"on":""}" data-color="${$}" style="background:${$}" aria-label="色 ${$}"></button>`).join("")}<button type="button" class="sw auto ${n.color?"":"on"}" data-color="" aria-label="おまかせ">自動</button></div></div>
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
      <div class="seg" id="theme-seg">${[["auto","自動"],["light","ライト"],["dark","ダーク"]].map(([$,w])=>`<button class="${$===(localStorage.getItem(Se)||"auto")?"on":""}" data-theme="${$}">${w}</button>`).join("")}</div>
      <div class="mp-sep"></div>
      <button class="btn" id="mp-logout">ログアウト</button>
    </section>`:""}`,_.querySelectorAll("[data-period]").forEach($=>{$.onclick=()=>{x.mpPeriod=$.dataset.period,pe(e)}}),!t)return;let g=document.getElementById("f-profile"),E=n.color||"";g.querySelectorAll("[data-color]").forEach($=>{$.onclick=()=>{E=$.dataset.color,g.querySelectorAll("[data-color]").forEach(w=>w.classList.toggle("on",w===$))}}),g.onsubmit=async $=>{$.preventDefault();try{let w=await z(g.querySelector(".btn.primary"),()=>X("保存しています…",()=>O("/api/me",{method:"PUT",body:{name:g.name.value,bio:g.bio.value,color:E}}),"プロフィールを保存しました")),R=w.user.name!==x.me.name;x.me={...x.me,...w.user},x.info.user=x.me,W.clear(),R&&P(`次からは「${w.user.name}」でログインしてください`),s===L&&pe(e)}catch(w){P(w.message)}};let I=document.getElementById("f-pin");I.onsubmit=async $=>{$.preventDefault();try{await z(I.querySelector(".btn"),()=>X("変更しています…",()=>O("/api/me",{method:"PUT",body:{pin:I.pin.value,newPin:I.newPin.value}}),"暗証番号を変えました")),I.reset()}catch(w){P(w.message)}},document.querySelectorAll("#theme-seg [data-theme]").forEach($=>{$.onclick=()=>{try{localStorage.setItem(Se,$.dataset.theme)}catch{}Ye($.dataset.theme),document.querySelectorAll("#theme-seg [data-theme]").forEach(w=>w.classList.toggle("on",w===$))}}),document.getElementById("mp-logout").onclick=()=>document.getElementById("logout").click()}async function qt(){Q("members");let e=L,t=await ee("/api/members");e===L&&(_.innerHTML=`
    <div class="mem-grid">${t.members.map(s=>`<a class="card mem ${s.id===x.me.id?"me":""}" href="#/u/${s.id}">
      <span class="mem-av" style="background:${te(s)}">${l(s.name.slice(0,1))}</span>
      <span class="mem-main">
        <b class="one">${l(s.name)}${s.isAdmin?'<span class="badge">管理者</span>':""}${s.id===x.me.id?'<span class="you">あなた</span>':""}</b>
        <small class="one">${s.bio?l(s.bio):`予想 ${s.predictions}件`}</small>
      </span>
      <span class="mem-val">${s.races?`<b class="${s.profit>0?"plus":s.profit<0?"minus":""}">${ze(s.profit)}</b><small>回収 ${U(s.recovery)}</small>`:"<small>成績なし</small>"}</span>
    </a>`).join("")}</div>
    <p class="hint">名前をタップすると、その人の収支・予想の履歴が見られます。</p>`)}function Bt(e){let t=new Date(`${e}T12:00:00+09:00`),s=(6-t.getUTCDay()+7)%7||7;return t.setUTCDate(t.getUTCDate()+s),t.toISOString().slice(0,10)}async function Qe(){if(Q("admin"),!x.me.isAdmin){_.innerHTML='<div class="card">管理者だけが使えます。</div>';return}let e=L,t=await O("/api/admin/status");if(e!==L)return;_.innerHTML=`
    <div class="card"><h2>手動で取得</h2>
      ${t.fetchEnabled?'<p class="muted small">自動取得は有効です。通常は操作不要です。</p>':'<div class="notice">自動取得は無効です（FETCH_ENABLED=0）。</div>'}
      <form id="f-list" class="row"><input type="date" name="date" value="${x.info.today}" style="width:auto"><button class="btn">この日のレース一覧を取得</button></form>
      <form id="f-race" class="row" style="margin-top:10px"><input name="raceId" placeholder="race_id（12桁）" style="width:180px" inputmode="numeric">
        <select name="kind" style="width:auto"><option value="all">出馬表+オッズ+近5走+結果</option><option value="shutuba">出馬表</option><option value="odds">オッズ</option><option value="result">結果</option><option value="past">近5走</option></select>
        <button class="btn">取得</button></form>
    </div>
    ${window.KB_API?`<div class="card"><h2>出走予定馬の確認</h2>
      <p class="muted small">netkeiba から何が返ってきているかを調べます（保存はしません）。結果をコピーして送ってください。</p>
      <form id="f-probe" class="row"><input type="date" name="date" value="${Bt(x.info.today)}" style="width:auto"><button class="btn">調べる</button></form>
      <div id="probe-out"></div></div>`:""}
    <div class="card"><h2>次に取得する予定</h2>
      <div class="log">${t.pending.map(n=>`<div>${l(n.kind)} ${l(n.id||n.date)}</div>`).join("")||'<span class="muted">なし</span>'}</div></div>
    <div class="card"><h2>取得ログ</h2>
      <div class="log">${t.log.map(n=>`<div class="${n.level==="error"?"error":""}">${ue(n.at)} ${l(n.message)}</div>`).join("")||'<span class="muted">まだありません</span>'}</div></div>
    <div class="card"><h2>メンバー</h2>
      <ul class="comments">${t.users.map(n=>`<li class="row"><b>${l(n.name)}</b>${n.isAdmin?'<span class="badge">管理者</span>':""}<span class="spacer"></span>
        <button class="btn small" data-reset="${n.id}" data-name="${l(n.name)}">暗証番号を再設定</button></li>`).join("")}</ul></div>`;let s=async(n,o)=>{let c=L;try{let p=await z(o,()=>X("netkeiba から取得しています…（数十秒かかることがあります）",()=>O("/api/admin/fetch",{method:"POST",body:n})));P(`✓ ${p.message}`),c===L&&Qe()}catch(p){P(p.message)}},a=document.getElementById("f-probe");a&&(a.onsubmit=async n=>{n.preventDefault();let o=a.querySelector("button");try{let c=await z(o,()=>X("netkeiba を調べています…",()=>O("/api/admin/probe",{method:"POST",body:{date:a.date.value}}))),p=document.getElementById("probe-out");p.innerHTML=`<pre class="probe">${l(c.report)}</pre><button class="btn small" id="probe-copy">結果をコピー</button>`,document.getElementById("probe-copy").onclick=async()=>{try{await navigator.clipboard.writeText(c.report),P("✓ コピーしました")}catch{let u=document.createRange();u.selectNodeContents(p.querySelector("pre")),getSelection().removeAllRanges(),getSelection().addRange(u),P("選択しました。コピーしてください")}}}catch(c){P(c.message)}}),document.getElementById("f-list").onsubmit=n=>{n.preventDefault(),s({kind:"list",date:n.target.date.value},n.target.querySelector("button"))},document.getElementById("f-race").onsubmit=n=>{n.preventDefault(),s({kind:n.target.kind.value,id:n.target.raceId.value.trim()},n.target.querySelector("button"))},_.querySelectorAll("[data-reset]").forEach(n=>{n.onclick=async()=>{let o=await tt(`${n.dataset.name} さんの新しい暗証番号（4〜8桁）`,{inputmode:"numeric"});if(o)try{await O(`/api/admin/users/${n.dataset.reset}/reset-pin`,{method:"POST",body:{pin:o}}),P("再設定しました")}catch(c){P(c.message)}}})}})();
