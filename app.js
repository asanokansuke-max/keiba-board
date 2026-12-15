(()=>{var he="keiba-board-token",be={get(){try{return localStorage.getItem(he)}catch{return null}},set(e){try{localStorage.setItem(he,e)}catch{}},del(){try{localStorage.removeItem(he)}catch{}}};function Ne(e){let t=window.__kb||(window.__kb={});window.KB_API=async(a,s,n)=>{var c;t.sent=(t.sent||0)+1,t.last=`${a} ${s}`;let o;try{let u=await e(JSON.stringify({method:a,path:s,body:n||null,token:be.get()}));t.got=(t.got||0)+1;try{o=typeof u=="string"?JSON.parse(u):u}catch{o={status:500,data:{error:`サーバーの返事が読めません: ${String(u).slice(0,200)}`}}}}catch(u){return t.failed=String(u&&u.message||u),{status:500,data:{error:"通信に失敗しました。電波の良いところでもう一度お試しください"}}}return(c=o==null?void 0:o.data)!=null&&c.token&&be.set(o.data.token),(s==="/api/logout"||(o==null?void 0:o.status)===401&&s!=="/api/login")&&be.del(),o}}Ne(async e=>{let t=await fetch(window.KB_GAS_URL,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:e,redirect:"follow"});if(!t.ok)throw new Error(`HTTP ${t.status}`);return t.text()});var H={tansho:{label:"単勝",picks:1,ordered:!0},fukusho:{label:"複勝",picks:1,ordered:!0},wakuren:{label:"枠連",picks:2,ordered:!1,frame:!0},umaren:{label:"馬連",picks:2,ordered:!1},wide:{label:"ワイド",picks:2,ordered:!1},umatan:{label:"馬単",picks:2,ordered:!0},sanrenpuku:{label:"3連複",picks:3,ordered:!1},sanrentan:{label:"3連単",picks:3,ordered:!0}};function st(e,t){return(H[e].ordered?t:[...t].sort((n,o)=>n-o)).join("-")}function Ce(e,t){if(t===0)return[[]];let a=[];return e.forEach((s,n)=>{let o=e.filter((c,u)=>u!==n);for(let c of Ce(o,t-1))a.push([s,...c])}),a}function Pe(e,t){if(t===0)return[[]];let a=[];return e.forEach((s,n)=>{for(let o of Pe(e.slice(n+1),t-1))a.push([s,...o])}),a}function Z(e){var o;let t=H[e.type];if(!t)return[];let a=t.picks,s=new Map,n=[];if(e.mode==="box"){let c=[...new Set((((o=e.cols)==null?void 0:o[0])||[]).map(Number))].sort((u,b)=>u-b);if(n=t.ordered?Ce(c,a):Pe(c,a),t.frame)for(let u of c)n.push([u,u])}else{let c=(e.cols||[]).slice(0,a).map(u=>[...new Set((u||[]).map(Number))]);if(c.length<a)return[];n=[[]];for(let u of c){let b=[];for(let p of n)for(let g of u)b.push([...p,g]);n=b}n=n.filter(u=>t.frame||new Set(u).size===u.length)}for(let c of n){if(c.some(b=>!Number.isInteger(b)||b<1||b>18))continue;let u=st(e.type,c);s.has(u)||s.set(u,t.ordered?c:[...c].sort((b,p)=>b-p))}return[...s.values()]}function fe(e){return e.umaban!=null?String(e.umaban):e.horseId?`h:${e.horseId}`:`n:${e.name}`}function ge(e){return!!(e!=null&&e.length)&&e.every(t=>t.umaban!=null)}var _=document.getElementById("app"),x={me:null,info:null,venue:null},l=e=>String(e!=null?e:"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),q=e=>e==null?"-":`${Number(e).toLocaleString("ja-JP")}円`,U=e=>e==null?"-":`${e}%`,Ie=["日","月","火","水","木","金","土"],We=e=>{let t=new Date(`${e}T12:00:00+09:00`);return`${t.getMonth()+1}/${t.getDate()}(${Ie[t.getDay()]})`},pe=e=>new Date(e).toLocaleString("ja-JP",{timeZone:"Asia/Tokyo",month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"}),le=e=>e?`<span class="grade ${l(e)}">${l(e)}</span>`:"";function P(e){let t=document.getElementById("toast");t.textContent=e,t.classList.add("show"),clearTimeout(P.timer),P.timer=setTimeout(()=>t.classList.remove("show"),2500)}var ye=0,De=null;function Oe(e){ye=Math.max(0,ye+e);let t=document.getElementById("progress");t&&(clearTimeout(De),ye>0?De=setTimeout(()=>t.classList.add("on"),120):t.classList.remove("on"))}async function z(e,t){e&&(e.disabled=!0,e.classList.add("loading"));try{return await t()}finally{e&&e.isConnected&&(e.disabled=!1,e.classList.remove("loading"))}}function Ue({message:e,ok:t="OK",input:a=null}){return new Promise(s=>{let n=document.createElement("div");n.className="dlg",n.innerHTML=`<div class="dlg-back"></div><div class="dlg-box" role="dialog" aria-modal="true">
      <p>${l(e)}</p>
      ${a?`<input class="dlg-in" ${a.inputmode?`inputmode="${a.inputmode}"`:""} autocomplete="off">`:""}
      <div class="dlg-btns"><button class="btn" data-v="0">やめる</button><button class="btn ${t==="削除する"?"danger":"primary"}" data-v="1">${l(t)}</button></div></div>`,document.body.appendChild(n);let o=n.querySelector(".dlg-in"),c=u=>{n.remove(),s(u)};n.querySelector('[data-v="0"]').onclick=()=>c(a?null:!1),n.querySelector(".dlg-back").onclick=()=>c(a?null:!1),n.querySelector('[data-v="1"]').onclick=()=>c(a?o.value.trim()||null:!0),(o||n.querySelector('[data-v="1"]')).focus()})}var nt=(e,t)=>Ue({message:e,ok:t}),ot=(e,t={})=>Ue({message:e,input:t});async function ee(e,t,a){let s=document.getElementById("busy-pop");s.querySelector("span").textContent=e,s.classList.add("show");try{let n=await t();return s.classList.remove("show"),a&&P(`✓ ${a}`),n}catch(n){throw s.classList.remove("show"),n}}async function O(e,t={}){let a,s;(t.method||"GET")!=="GET"&&W.clear(),t.quiet||Oe(1);try{if(window.KB_API)({status:a,data:s}=await window.KB_API(t.method||"GET",e,t.body));else{let o=await fetch(e,{method:t.method||"GET",headers:t.body?{"Content-Type":"application/json"}:{},body:t.body?JSON.stringify(t.body):void 0});a=o.status,s=await o.json().catch(()=>({}))}}finally{t.quiet||Oe(-1)}if(s||(s={}),a===401&&!e.startsWith("/api/login"))throw G.go("#/login",{replace:!0}),new Error(s.error);if(a>=400){let o=new Error(s.error||`エラー (${a})`);throw o.data=s,o}return s}var W=new Map,L=0,it=4e3;async function te(e){let t=W.get(e);if(t!=null&&t.promise)try{return await t.promise}catch{W.delete(e)}else if(t){if(Date.now()-t.at>it){let s=L;O(e,{quiet:!0}).then(n=>{if(W.set(e,{data:n,at:Date.now()}),s===L&&!x.dirty&&JSON.stringify(n)!==JSON.stringify(t.data)){let o=window.scrollY;ke().then(()=>window.scrollTo(0,o))}}).catch(()=>{})}return t.data}let a=await O(e);return W.set(e,{data:a,at:Date.now()}),a}function Me(e,t=400){setTimeout(()=>{for(let a of e){if(W.has(a))continue;let s=O(a,{quiet:!0}).then(n=>(W.set(a,{data:n,at:Date.now()}),n));s.catch(()=>W.delete(a)),W.set(a,{promise:s})}},t)}var lt={home:"レース",rank:"ランキング",admin:"管理",me:"マイページ",members:"メンバー",member:"メンバー"};function Q(e){let t=x.me;if(document.getElementById("menu-btn").hidden=!t,document.getElementById("nav-admin").hidden=!(t!=null&&t.isAdmin),document.getElementById("page-title").textContent=lt[e]||"",t){let a=(t.name||"?").slice(0,1);document.getElementById("me-big").textContent=a,document.getElementById("me-big").style.background=ae(t),document.getElementById("me-name").textContent=t.name,document.getElementById("me-role").textContent=t.isAdmin?"管理者":"メンバー"}document.querySelectorAll("[data-nav]").forEach(a=>a.classList.toggle("active",a.dataset.nav===e)),Re()}var F=document.getElementById("drawer"),Ae=document.getElementById("menu-btn");function ct(){var e;F.hidden=!1,requestAnimationFrame(()=>F.classList.add("open")),Ae.setAttribute("aria-expanded","true"),document.body.classList.add("lock"),(e=F.querySelector(".drawer-panel a, .drawer-panel button"))==null||e.focus({preventScroll:!0})}function Re(){F.hidden||(F.classList.remove("open"),Ae.setAttribute("aria-expanded","false"),document.body.classList.remove("lock"),setTimeout(()=>{F.classList.contains("open")||(F.hidden=!0)},200))}Ae.onclick=ct;F.addEventListener("click",e=>{e.target.closest("[data-close], a[data-nav]")&&Re()});document.addEventListener("keydown",e=>{e.key==="Escape"&&Re()});document.getElementById("logout").onclick=async()=>{await O("/api/logout",{method:"POST"}),x.me=null,G.go("#/login")};function rt(e){let t=(s,n=14)=>`<span class="sk" style="width:${s};height:${n}px"></span>`,a=(s,n="")=>`<div class="card sk-card ${n}">${s}</div>`;return e==="race"?`<div class="sk-row">${t("42%",36)}${t("26%",36)}</div>
      ${a(`${t("18%",24)}${t("40%",14)}${t("70%",30)}${t("85%",26)}`,"sk-hero")}
      ${a(`<div class="sk-row">${t("22%",44)}${t("22%",44)}${t("22%",44)}${t("22%",44)}</div>`)}
      ${a(Array.from({length:5},()=>`<div class="sk-row">${t("40px",40)}${t("60%",40)}${t("40px",40)}</div>`).join(""))}`:`${a(`<div class="sk-row">${t("30%",48)}${t("30%",48)}${t("30%",48)}</div>`)}
    ${a(`${t("20%",24)}${t("65%",32)}${t("80%",16)}`,"sk-hero")}
    ${a(`${t("50%",22)}`)}${a(`${t("50%",22)}`)}`}async function ke(){let t=(G.get().slice(1)||"/").split("/").filter(Boolean),a=++L;x.dirty=!1;let s=setTimeout(()=>{a===L&&x.me&&(_.innerHTML=rt(t[0]==="r"?"race":"home"))},150);try{if(x.info||(t.length||Me(["/api/home"],0),x.info=await O("/api/me"),x.me=x.info.user),!x.me&&t[0]!=="login"){G.go("#/login",{replace:!0});return}return t[0]==="login"?dt():t[0]==="r"?await we(t[1],t[2]):t[0]==="rank"?await Ze(t[1]):t[0]==="admin"?await tt():t[0]==="me"?await $e(x.me.id):t[0]==="u"&&t[1]?await $e(t[1]):t[0]==="members"?await Pt():await pt(t[0]==="d"?t[1]:null)}catch(n){n.message&&a===L&&(_.innerHTML=`<div class="card error">${l(n.message)}</div>`)}finally{clearTimeout(s)}}var G=(()=>{var s,n;let e=(n=(s=window.google)==null?void 0:s.script)==null?void 0:n.history,t=e?"":location.hash,a=()=>{window.scrollTo(0,0),ke()};if(e)e.setChangeHandler(o=>{var c;t=(c=o.location)!=null&&c.hash?`#${o.location.hash}`:"",a()});else{let o=()=>{location.hash!==t&&(t=location.hash,a())};window.addEventListener("popstate",o),window.addEventListener("hashchange",o)}return{get:()=>t,set(o){t=o;try{e?e.replace(null,null,o.slice(1)):history.replaceState(null,"",o)}catch{}},go(o,{replace:c=!1}={}){if(o===t){a();return}t=o;try{e?(c?e.replace:e.push)(null,null,o.slice(1)):history[c?"replaceState":"pushState"](null,"",o)}catch{}a()},start(){window.__kb&&(window.__kb.started=!0),ke()}}})();document.addEventListener("click",e=>{let t=e.target.closest('a[href^="#"]');!t||t.target||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.button||(e.preventDefault(),G.go(t.getAttribute("href")))});window.addEventListener("error",e=>{document.getElementById("boot-loading")&&(_.innerHTML=`<div class="card error">画面の読み込みでエラーが起きました：${l(e.message)}</div>`)});setTimeout(()=>{let e=document.getElementById("boot-loading");e&&(e.textContent="読み込みに時間がかかっています…（通信が遅いか、サーバーでエラーが起きている可能性があります）")},15e3);G.start();function dt(){var t;Q(null);let e=(t=x.info)==null?void 0:t.needPasscode;_.innerHTML=`
  <form class="card login" id="login">
    <h1>🏇 競馬予想ボード</h1>
    <p class="muted small">仲間内で予想を共有するためのページです。初めての人は、名前と暗証番号を決めて登録してください。</p>
    <label class="field"><span>名前（ニックネーム）</span><input name="name" maxlength="20" autocomplete="username" required></label>
    <label class="field"><span>暗証番号（4〜8桁の数字）</span><input name="pin" type="password" inputmode="numeric" pattern="\\d{4,8}" autocomplete="current-password" required></label>
    ${e?'<label class="field"><span>合言葉（初回登録のときだけ）</span><input name="passcode" autocomplete="off"></label>':""}
    <p class="error" id="err"></p>
    <button class="btn primary" style="width:100%">ログイン / 登録</button>
  </form>`,document.getElementById("login").onsubmit=async a=>{a.preventDefault();let s=new FormData(a.target);try{let n=await z(a.target.querySelector("button"),()=>O("/api/login",{method:"POST",body:Object.fromEntries(s)}));x.me=n.user,x.info.user=n.user,G.go("#/")}catch(n){document.getElementById("err").textContent=n.message}}}var mt={G1:1,G2:2,G3:3,L:4},Y=e=>mt[e]||9;function oe(e){return e==null?"":e>=1e4?"p4":e>=5e3?"p3":e>=1e3?"p2":"p1"}var Je=e=>`<span class="pay ${oe(e)}">${q(e)}</span>${e>=1e4?'<span class="man">万馬券</span>':""}`;function Ge(e){let t=new Date(e).getTime()-Date.now();if(t<=0)return"発走済み";let a=Math.floor(t/6e4);if(a<60)return`締切まであと${a}分`;let s=Math.floor(a/60);return s<24?`締切まであと${s}時間${a%60}分`:`締切まであと${Math.floor(s/24)}日`}var me=new Set((()=>{try{return JSON.parse(sessionStorage.getItem("openVenues")||"[]")}catch{return[]}})()),ut=()=>{try{sessionStorage.setItem("openVenues",JSON.stringify([...me]))}catch{}};async function pt(e){var p;Q("home");let t=L,a=await te(`/api/home${e?`?date=${e}`:""}`);if(t!==L)return;let{dates:s,races:n}=a;e=a.date;let o=x.info.today,c=[...new Set(n.map(g=>g.venue))],u=n.filter(g=>Y(g.grade)<=3).sort((g,E)=>Y(g.grade)-Y(E.grade)||g.raceNo-E.raceNo),b=$t(s,e,o);_.innerHTML=`
    ${b}
    ${n.length?"":`<div class="card muted">${We(e)} のレースはまだ取得されていません。出馬表は通常、開催の2日前（木曜）ごろに出ます。${x.me.isAdmin?'<br><a href="#/admin">管理画面</a>から手動で取得もできます。':""}</div>`}
    ${u.length?`<div class="features">${u.map(ht).join("")}</div>`:""}
    ${(p=a.ahead)!=null&&p.length?`<section class="ahead" aria-label="この先の大レース">
      <h2 class="ahead-h">この先の大レース<small>登録馬が出ています。枠順確定前でも印を付けられます</small></h2>
      <div class="ahead-list">${a.ahead.map(g=>bt(g,o)).join("")}</div></section>`:""}
    ${c.map(g=>{let E=n.filter(S=>S.venue===g),I=[...E].sort((S,d)=>Y(S.grade)-Y(d.grade)||d.raceNo-S.raceNo).find(S=>S.raceNo===11||S.grade)||E.at(-1),$=E.filter(S=>S.mine).length,w=E.filter(S=>S.hasResult).length,A=`${e}:${g}`;return`<details class="card venue" data-key="${l(A)}" ${me.has(A)?"open":""}>
        <summary>
          <span class="venue-name">${l(g)}</span>
          <span class="v-info">
            <span class="v-sub">${E[0].kai?`${E[0].kai}回${l(g)}${E[0].day}日目 ・ `:""}${w===E.length?"全R確定":w?`${w}/${E.length}R確定`:`${E.length}R`}</span>
            ${I?`<span class="v-main">${I.raceNo}R ${le(I.grade)}${l(I.name)}</span>`:""}
          </span>
          <span class="v-mine ${$?"on":""}">予想<b>${$}</b>/${E.length}</span>
          <span class="chev" aria-hidden="true"></span>
        </summary>
        <div class="races">${E.map(ft).join("")}</div>
      </details>`}).join("")}`,_.querySelectorAll("details.venue").forEach(g=>{g.addEventListener("toggle",()=>{g.open?me.add(g.dataset.key):me.delete(g.dataset.key),ut()})}),Me(u.slice(0,3).map(g=>`/api/races/${g.id}`))}function $t(e,t,a){var g,E;if(!e.length)return'<div class="card muted small">まだレース情報がありません</div>';let s=Math.max(3,Math.min(5,Math.floor((Math.min(innerWidth,980)-120)/64))),n=Math.max(0,e.findIndex(I=>I.date===t)),o=Math.min(Math.max(0,n-Math.floor(s/2)),Math.max(0,e.length-s)),c=e.slice(o,o+s),u=(g=e[n-1])==null?void 0:g.date,b=(E=e[n+1])==null?void 0:E.date,p=I=>{var S;let $=new Date(`${I.date}T12:00:00+09:00`),w=$.getDay(),A=(S=I.top)==null?void 0:S.grade;return`<a class="day ${I.date===t?"on":""} ${I.date===a?"today":""} ${w===0?"sun":w===6?"sat":""}" href="#/d/${I.date}" ${I.date===t?'aria-current="date"':""} aria-label="${$.getMonth()+1}月${$.getDate()}日${A?` ${l(A)}あり`:""}">
      <span class="wd">${I.date===a?"今日":Ie[w]}</span>
      <b><small>${$.getMonth()+1}/</small>${$.getDate()}</b>
      ${A?`<i class="day-g ${l(A)}">${l(A)}</i>`:""}
    </a>`};return`<nav class="datebar" id="dates" aria-label="開催日">
    <a class="day-arrow ${u?"":"off"}" ${u?`href="#/d/${u}"`:'aria-disabled="true"'} aria-label="前の開催日">‹</a>
    <div class="days" style="--n:${c.length}">${c.map(p).join("")}</div>
    <a class="day-arrow ${b?"":"off"}" ${b?`href="#/d/${b}"`:'aria-disabled="true"'} aria-label="次の開催日">›</a>
  </nav>`}function ht(e){let t=e.hasResult?`<span>1着 <b>${l(e.winner||"")}</b></span>${e.topPay?`<span class="f-pay">3連単 ${Je(e.topPay)}</span>`:""}`:`<span class="f-count">${e.postAt?Ge(e.postAt):""}</span>${e.favorite?`<span>1番人気 <b>${l(e.favorite)}</b></span>`:""}`;return`<a class="feature g-${l(e.grade)}" href="#/r/${e.id}">
    <div class="f-top"><span class="f-grade">${l(e.grade)}</span><span class="one">${l(e.venue)}${e.raceNo}R　${l(e.startTime||"")}発走　${l(e.course||"")}</span></div>
    <div class="f-name">${l(e.name)}</div>
    <div class="f-foot">${t}</div>
    <div class="f-cta"><span>${e.predictionCount?`${e.predictionCount}人が予想中`:"まだ誰も予想していません"}</span>
      <span class="f-btn">${e.hasResult?"結果を見る":e.mine?"予想を見直す":"予想する"} →</span></div>
  </a>`}function bt(e,t){let a=new Date(`${e.date}T12:00:00+09:00`),s=Math.round((a-new Date(`${t}T12:00:00+09:00`))/864e5);return`<a class="ahead-card g-${l(e.grade)}" href="#/r/${e.id}">
    <div class="ah-date"><b>${a.getMonth()+1}/${a.getDate()}</b><span>(${Ie[a.getDay()]})</span><i>あと${s}日</i></div>
    <div class="ah-main">
      <div class="ah-name">${le(e.grade)}${l(e.name)}</div>
      <div class="ah-meta">${l(e.venue||"")}${e.raceNo}R${e.course?`・${l(e.course)}`:""}${e.headcount?`・${e.drawFixed?"":"登録"}${e.headcount}頭`:""}</div>
    </div>
    <div class="ah-side ${e.mine?"mine":""}">${e.mine?"予想済":e.predictionCount?`<b>${e.predictionCount}</b>人`:"予想する"}</div>
  </a>`}function ft(e){let t=e.hasResult?`<span class="pay ${oe(e.topPay)}">${e.topPay?q(e.topPay):"確定"}</span><small>${e.topPay?"3連単":""}</small>`:`<b>${e.predictionCount}</b><small>人が予想</small>`,a=e.hasResult&&e.winner?`1着 ${l(e.winner)}`:`${l(e.startTime||"")}　${l(e.course||"")}${e.headcount?`　${e.headcount}頭`:""}`;return`<a class="race-item ${Y(e.grade)<=3?`ri-${l(e.grade)}`:""}" href="#/r/${e.id}">
    <div class="race-no ${e.mine?"mine":""}" ${e.mine?'title="予想済み"':""}>${e.raceNo}R</div>
    <div class="ri-main"><div class="race-name">${le(e.grade)}${l(e.name)}</div><div class="race-meta">${a}</div></div>
    <div class="ri-side">${t}</div>
  </a>`}var J=["◎","○","▲","△","☆","✓"],re={card:'<path d="M4 5h16M4 10h16M4 15h16M4 20h10"/>',all:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.2c3 .2 5 2.5 5 5.8"/>',result:'<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4v1.5A3.5 3.5 0 0 0 7.5 11M17 6h3v1.5a3.5 3.5 0 0 1-3.5 3.5M12 14v4M8.5 20.5h7"/>',talk:'<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 3.5V17A2.5 2.5 0 0 1 4 14.5z"/>'},de=(e,t,a,s)=>`<button data-tab="${e}">
  <span class="tab-ico"><svg viewBox="0 0 24 24" aria-hidden="true">${a}</svg>${s?`<span class="cnt">${s}</span>`:""}</span>
  <span class="tab-label">${t}</span></button>`;async function we(e,t){var f,j,h,i,m,r,y;Q("home");let a=L,s=await te(`/api/races/${e}`),n=s.sameDay||(await te(`/api/races?date=${s.race.date}`)).races;if(a!==L)return;let o=n.filter(k=>k.venue===s.race.venue).sort((k,T)=>k.raceNo-T.raceNo),c=o.findIndex(k=>k.id===e),u=o[c-1],b=o[c+1],{race:p,started:g}=s;document.getElementById("page-title").textContent=`${p.venue}${p.raceNo}R`;let E=s.predictions.find(k=>k.user.id===x.me.id),I={marks:{...(E==null?void 0:E.marks)||{}},tickets:((E==null?void 0:E.tickets)||[]).map(({type:k,mode:T,cols:M,amount:N})=>({type:k,mode:T,cols:M,amount:N})),comment:(E==null?void 0:E.comment)||""};x.savedOnce=!!E;let $=g&&!x.me.isAdmin;t||(t=(f=p.result)!=null&&f.confirmed?"result":"card");let w=p.entries||[],A=(j=p.result)!=null&&j.confirmed?'<span class="status closed">確定</span>':g?'<span class="status closed">発走済み・結果待ち</span>':p.postAt?`<span class="status">${Ge(p.postAt)}（${pe(p.postAt)}締切）</span>`:"";_.innerHTML=`
    <nav class="subnav" aria-label="レースの移動">
      <a class="back-pill" href="#/d/${p.date}"><span aria-hidden="true">‹</span>${We(p.date)} ${l(p.venue)}</a>
      <span class="race-step">
        ${u?`<a href="#/r/${u.id}" aria-label="前のレース">‹ ${u.raceNo}R</a>`:'<span class="off">‹</span>'}
        <b>${p.raceNo}R</b>
        ${b?`<a href="#/r/${b.id}" aria-label="次のレース">${b.raceNo}R ›</a>`:'<span class="off">›</span>'}
      </span>
    </nav>
    <div class="card race-head hero ${Y(p.grade)<=3?`hero-${l(p.grade)}`:""}">
      <a class="src-link" href="${l(p.sourceUrl)}" target="_blank" rel="noopener">元のページ ↗</a>
      ${p.grade?`<span class="hero-grade">${l(p.grade)}</span>`:""}<h1><small>${l(p.venue)}${p.raceNo}R</small>${l(p.name)}</h1>
      <div class="facts">${[p.startTime&&`${p.startTime}発走`,p.course,p.headcount&&`${p.headcount}頭`,(p.weather||p.baba)&&[p.weather,p.baba&&`馬場${p.baba}`].filter(Boolean).join("・")].filter(Boolean).map(k=>`<span>${l(k)}</span>`).join("")}</div>
      ${p.conditions?`<div class="sub small">${l(p.conditions)}</div>`:""}
      ${wt(p,g)}
      ${A}
      ${w.length&&!ge(w)?'<span class="status predraw">枠順未確定・出走予定馬</span>':""}
      ${p.oddsUpdatedAt&&!((h=p.result)!=null&&h.confirmed)?`<span class="odds-at">オッズ ${pe(p.oddsUpdatedAt)}更新</span>`:""}
    </div>
    <div class="tabs" id="tabs" style="--n:${(m=(i=p.result)==null?void 0:i.order)!=null&&m.length?4:3}">
      ${de("card","出馬表",re.card)}
      ${de("all","みんな",re.all,s.predictions.length+s.hiddenCount)}
      ${(y=(r=p.result)==null?void 0:r.order)!=null&&y.length?de("result","結果",re.result):""}
      ${de("talk","コメント",re.talk,s.comments.length)}
    </div>
    <div id="pane"></div>`;let S={card:()=>Se(s,I,$),all:()=>At(s),result:()=>Lt(s),talk:()=>Bt(s)},d=k=>{S[k]||(k="card"),document.querySelectorAll("#tabs button").forEach(T=>T.classList.toggle("on",T.dataset.tab===k)),S[k](),G.set(`#/r/${e}/${k}`)};document.getElementById("tabs").onclick=k=>{var M;let T=(M=k.target.closest("[data-tab]"))==null?void 0:M.dataset.tab;T&&d(T)},d(t),Me([b,u].filter(Boolean).map(k=>`/api/races/${k.id}`)),!w.length&&t==="card"&&document.getElementById("pane").insertAdjacentHTML("afterbegin",'<div class="notice">出馬表がまだ取得されていません。出走馬が決まると自動で表示されます。</div>')}function Fe(e){return e.rank==null?"fx":e.rank<=3?`f${e.rank}`:e.rank<=5?"f4":"f9"}function gt(e){return e!=null&&e.length?`<span class="form" aria-label="近走の着順 ${e.map(t=>t.rankText||"-").join("、")}">${e.slice(0,5).map(t=>{var a;return`<i class="${Fe(t)}">${(a=t.rank)!=null?a:l((t.rankText||"-").slice(0,1))}</i>`}).join("")}</span>`:'<span class="form none">近走なし</span>'}function yt(e){let[t,a,s]=e.split("-");return`${t===x.info.today.slice(0,4)?"":`${t.slice(2)}/`}${Number(a)}/${Number(s)}`}var ne={horse:e=>`https://db.netkeiba.com/horse/${encodeURIComponent(e)}/`,pedigree:e=>`https://db.netkeiba.com/horse/ped/${encodeURIComponent(e)}/`,race:e=>`https://db.netkeiba.com/race/${encodeURIComponent(e)}/`,search:"https://db.netkeiba.com/?pid=horse_top"},vt=e=>`https://www.youtube.com/results?search_query=${encodeURIComponent(e)}`,kt=/(新馬|未勝利|勝クラス|オープン|以上|歳)$/,Ve=e=>!!e&&!kt.test(e.replace(/\s/g,""));function Ye({date:e,venue:t,name:a,raceNo:s}){let[n,o,c]=(e||"").split("-");return Ve(a)?`${n||""} ${a}`.trim():`${n?`${n}年${Number(o)}月${Number(c)}日`:""} ${t||""}${s?`${s}R`:""} ${a||""}`.trim()}var X=(e,t,a="")=>`<a class="yt ${a}" href="${l(vt(e))}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 7.5v9l7.5-4.5z"/></svg>${t}</a>`,ue=(e,t,a="")=>`<a class="ext ${a}" href="${l(e)}" target="_blank" rel="noopener">${t}<span aria-hidden="true">↗</span></a>`;function wt(e,t){var n;let a=Number((e.date||"").slice(0,4)),s=[];return(t||(n=e.result)!=null&&n.confirmed)&&s.push(X(Ye(e),"このレースの映像")),Ve(e.name)&&a&&(s.push(X(`${a-1} ${e.name}`,`${a-1}年の${e.name}`)),s.push(X(`${e.name} JRA`,"過去の映像を探す"))),s.length?`<div class="vid-links">${s.join("")}</div>`:""}var xe=e=>String(e||"").replace(/[▲△☆◇★\s　]/g,""),ze=(e,t)=>{let a=xe(e),s=xe(t);return!!a&&!!s&&(a===s||a.startsWith(s)||s.startsWith(a))},Qe=e=>{var t,a;return!!(e.jockey&&((a=(t=e.past)==null?void 0:t[0])!=null&&a.jockey)&&!ze(e.jockey,e.past[0].jockey))};function _e(e){var c;if(!e.jockey)return"";let t=(e.past||[]).filter(u=>ze(u.jockey,e.jockey)),a=t.filter(u=>u.rank===1).length,s=t.filter(u=>u.rank&&u.rank<=3).length,n=(c=e.past)!=null&&c.length?t.length?`この馬では近${e.past.length}走中 ${t.length}回騎乗（${a}勝・3着内${s}回）`:`この馬には近${e.past.length}走で初騎乗`:"",o=Qe(e);return`<div class="jk">
    <span class="jk-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="7" r="3.2"/><path d="M5 21c.5-4.2 3.3-7 7-7s6.5 2.8 7 7"/><path d="M8.5 5.6C9.3 3.9 10.6 3 12 3s2.7.9 3.5 2.6"/></svg></span>
    <div class="jk-main">
      <div class="jk-name"><b>${l(e.jockey)}</b>${o?`<span class="tag-chg">乗り替わり</span><small>前走 ${l(e.past[0].jockey)}</small>`:""}</div>
      ${n?`<small>${n}</small>`:""}
    </div>
    <div class="jk-links">${e.jockeyId?ue(`https://db.netkeiba.com/jockey/${encodeURIComponent(e.jockeyId)}/`,"騎手の成績"):""}${X(`${xe(e.jockey)} 騎手`,"騎手の映像")}</div>
  </div>`}function He(e){return`<div class="pr-links">${e.horseId?`${ue(ne.horse(e.horseId),"全成績・プロフィール")}${ue(ne.pedigree(e.horseId),"血統")}`:ue(ne.search,"netkeiba で馬を探す")}${e.name?X(`${e.name} 競馬`,"この馬の映像"):""}</div>`}function xt(e,t){return e!=null&&e.length?`<div class="hr-past">${_e(t)}${e.map((a,s)=>{var n,o;return`
    <div class="pr">
      <span class="pr-rank ${Fe(a)}"><b>${l(a.rankText||"-")}</b>${a.rank?"<small>着</small>":""}</span>
      <div class="pr-body">
        <div class="pr-l1"><span class="pr-when">${s===0?"前走":`${s+1}走前`}</span>${a.raceId?`<a class="one race-link" href="${l(ne.race(a.raceId))}" target="_blank" rel="noopener">${l(a.race)}</a>`:`<b class="one">${l(a.race)}</b>`}${a.grade?le(a.grade):""}${a.date?X(Ye({date:a.date,venue:a.venue,name:a.race,raceNo:a.raceId?Number(a.raceId.slice(-2)):null}),"映像","sm"):""}</div>
        <div class="pr-meta">${[`${yt(a.date)} ${l(a.venue)}`,l(a.course),a.baba&&l(a.baba),`${(n=a.headcount)!=null?n:"-"}頭${(o=a.umaban)!=null?o:"-"}番`,a.ninki&&`<b>${a.ninki}人気</b>`,l(`${a.jockey}${a.weight?` ${a.weight}`:""}`)].filter(Boolean).map(c=>`<span>${c}</span>`).join("")}</div>
        <div class="pr-meta">${[a.time&&`<b>${l(a.time)}</b>`,a.last3f&&`上がり<b>${l(a.last3f)}</b>`,a.passage&&`通過 ${l(a.passage)}`,a.bodyWeight&&l(a.bodyWeight),a.winner&&`${a.rank===1?"2着":"1着"} ${l(a.winner)}${a.margin?`（${l(a.margin)}）`:""}`].filter(Boolean).map(c=>`<span>${c}</span>`).join("")}</div>
      </div>
    </div>`}).join("")}${He(t)}</div>`:`<div class="hr-past">${_e(t)}<p class="muted small">近走のデータがありません（初出走、またはまだ取得していません）。</p>${He(t)}</div>`}var Ee={"◎":"m1","○":"m2","▲":"m3","△":"m4","☆":"m5","✓":"m6"},ie=e=>e?`<span class="mk ${Ee[e]||""}">${e}</span>`:"";function Et(e){return e?J.filter(t=>e[t]).map(t=>`<span class="sm">${ie(t)}<b>${e[t]}</b></span>`).join(""):""}var St={tansho:"1着",fukusho:"3着以内",wakuren:"1・2着の枠",umaren:"1・2着",wide:"3着内に2頭",umatan:"1着→2着",sanrenpuku:"1〜3着",sanrentan:"1→2→3着"};function Le(e){let t=H[e.type],a=s=>s.join(",");return e.mode==="box"?`BOX ${a(e.cols[0]||[])}`:e.kind==="nagashi"?`軸${e.cols.slice(0,e.axis||1).map(s=>s[0]).join(t.ordered?"→":",")} → ${a(e.cols.at(-1)||[])}`:e.cols.every(s=>s.length===1)?e.cols.map(s=>s[0]).join(t.ordered?"→":"-"):e.cols.map(a).join(" / ")}function qe(e,t){var o,c,u;if((o=H[e.type])!=null&&o.frame)return"";let a=b=>{var p;return`${b}${((p=t.find(g=>g.umaban===b))==null?void 0:p.name)||""}`};if(e.kind==="nagashi"){let p=`軸 ${e.cols.slice(0,e.axis||1).map(g=>a(g[0])).join((c=H[e.type])!=null&&c.ordered?"→":"・")} → 相手 ${(e.cols.at(-1)||[]).map(a).join("・")}`;return p.length>120?`${p.slice(0,120)}…`:p}let n=e.cols.map(b=>b.map(a).join("・")).join((u=H[e.type])!=null&&u.ordered&&e.mode!=="box"?" → ":" ／ ");return n.length>120?`${n.slice(0,120)}…`:n}function Se(e,t,a){var h,i,m;let{race:s,markSummary:n}=e,o=s.entries||[],c=document.getElementById("pane"),u=x.info.uniqueMarks,b=(h=x.openPast||(x.openPast={}))[i=s.id]||(h[i]=new Set),p=x.entrySort||"umaban",g=ge(o),E=[...o].sort((r,y)=>{var k,T;return p==="ninki"?r.scratched-y.scratched||(r.ninki||99)-(y.ninki||99):((k=r.umaban)!=null?k:99)-((T=y.umaban)!=null?T:99)}),I=Math.max(...o.filter(r=>r.odds>0).map(r=>1/r.odds),0),$=r=>r.odds>0&&I?Math.max(4,Math.round(100/r.odds/(100*I)*100)):0,w=E.map(r=>{var M,N,C;let y=fe(r),k=Et(n[y]),T=r.ninki&&r.ninki<=3?`pop pop${r.ninki}`:"pop";return`
    <div class="hr ${r.scratched?"scratched":""} ${t.marks[y]?"marked":""} ${b.has(y)?"open":""}" data-row="${l(y)}" tabindex="0" role="button" aria-expanded="${b.has(y)}" aria-label="${l(r.name)}の近走を${b.has(y)?"閉じる":"見る"}">
      ${r.umaban!=null?`<div class="hr-num w${r.waku}"><span class="hr-waku">${(M=r.waku)!=null?M:""}枠</span><b>${r.umaban}</b></div>`:'<div class="hr-num w0 tbd"><span class="hr-waku">枠順</span><b>未定</b></div>'}
      <div class="hr-main">
        <div class="hr-name"><span class="one">${l(r.name)}</span>${r.scratched?'<span class="tag-x">取消</span>':""}</div>
        <div class="hr-sub one">${l(r.sexAge)}・${(N=r.weight)!=null?N:"-"}kg・<b>${l(r.jockey)}</b>${Qe(r)?'<span class="tag-chg sm" title="前走と騎手が違う">替</span>':""}<span class="hide-sm">・${l(r.trainer)}・${l(r.bodyWeight||"")}</span></div>
        <div class="hr-foot">${gt(r.past)}${k?`<span class="summary-marks">${k}</span>`:""}</div>
      </div>
      ${!g&&r.odds==null?"":`<div class="hr-odds"><b>${(C=r.odds)!=null?C:"-"}</b><span class="${T}">${r.ninki?`${r.ninki}人気`:"—"}</span><span class="bar"><i style="width:${$(r)}%"></i></span></div>`}
      <button class="mark-btn ${Ee[t.marks[y]]||""}" data-key="${l(y)}" ${a||r.scratched?"disabled":""} aria-label="${l(r.name)}の印">${t.marks[y]||""}</button>
    </div>
    ${b.has(y)?xt(r.past,r):""}`}).join("");c.innerHTML=`
    ${o.length?`<div class="card entry-card ${g?"":"predraw"}">
      <div class="entry-head">
        <div><b>${g?"出走":"出走予定"} ${o.filter(r=>!r.scratched).length}頭</b><span class="legend">${J.map(ie).join("")}</span></div>
        <div class="seg" role="group" aria-label="並び順">
          <button data-sort="umaban" class="${p==="umaban"?"on":""}">馬番順</button>
          <button data-sort="ninki" class="${p==="ninki"?"on":""}">人気順</button>
        </div>
      </div>
      ${g?"":'<div class="predraw-note"><b>枠順が決まる前の出走予定馬です</b>印はもう付けられます。枠順が決まると、付けた印はそのまま馬番に引き継がれます。買い目は枠順確定後に作れます。</div>'}
      <div class="hr-list">${w}</div>
      <p class="hint">右の丸をタップすると印が ${J.join("→")}→なし と変わります（${u.join("")}は1頭ずつ）。馬の行をタップすると近5走が開きます。バーは単勝オッズから見た人気の強さです。</p>
    </div>`:""}
    <div class="card">
      <h2>🎫 買い目</h2>
      <ul class="ticket-list" id="tickets"></ul>
      ${a?"":'<div id="builder"></div>'}
      <label class="field"><span>見解・コメント</span><textarea id="comment" maxlength="1000" ${a?"disabled":""} placeholder="狙い、展開予想など">${l(t.comment)}</textarea></label>
      ${a?'<p class="muted small">発走時刻を過ぎたので変更できません。</p>':'<p class="muted small t-total" id="grand"></p>'}
    </div>
    ${a?"":`<div class="save-dock" id="save-dock">
      <div class="sd-info"><b id="sd-state"></b><small id="sd-sum"></small></div>
      <button class="btn primary big" id="save">予想を保存</button>
    </div>`}`;function A(){var M;let r=document.getElementById("sd-state");if(!r)return;let y=Object.keys(t.marks).length,k=t.tickets.reduce((N,C)=>N+Z(C).length,0),T=t.tickets.reduce((N,C)=>N+Z(C).length*C.amount,0);r.textContent=x.dirty?"● 未保存の変更があります":x.savedOnce?"✓ 保存済み":"まだ保存していません",r.className=x.dirty?"dirty":x.savedOnce?"saved":"",document.getElementById("sd-sum").textContent=`印 ${y}頭${k?`・買い目 ${k}点 ${q(T)}`:""}・コメント${(((M=document.getElementById("comment"))==null?void 0:M.value)||t.comment).trim()?"あり":"なし"}`}function S(){x.dirty=!0,A()}c.querySelectorAll(".hr[data-row]").forEach(r=>{let y=k=>{var N,C;if(k.target.closest(".mark-btn"))return;let T=r.dataset.row;b.has(T)?b.delete(T):b.add(T),t.comment=(C=(N=document.getElementById("comment"))==null?void 0:N.value)!=null?C:t.comment;let M=window.scrollY;Se(e,t,a),window.scrollTo(0,M)};r.addEventListener("click",y),r.addEventListener("keydown",k=>{(k.key==="Enter"||k.key===" ")&&k.target===r&&(k.preventDefault(),y(k))})}),c.querySelectorAll("[data-sort]").forEach(r=>{r.onclick=()=>{var y,k;t.comment=(k=(y=document.getElementById("comment"))==null?void 0:y.value)!=null?k:t.comment,x.entrySort=r.dataset.sort,Se(e,t,a)}}),c.querySelectorAll(".mark-btn").forEach(r=>{r.onclick=()=>{var T;let y=r.dataset.key;S();let k=J.indexOf(t.marks[y]);for(;;){k++;let M=J[k];if(!M){delete t.marks[y];break}if(!(u.includes(M)&&Object.entries(t.marks).some(([C,V])=>V===M&&C!==y))){t.marks[y]=M;break}}r.textContent=t.marks[y]||"",r.className=`mark-btn ${Ee[t.marks[y]]||""}`,(T=r.closest(".hr"))==null||T.classList.toggle("marked",!!t.marks[y]),f()}});let d=()=>{let r=document.getElementById("tickets");r.innerHTML=t.tickets.length?t.tickets.map((T,M)=>{let N=Z(T).length;return`<li><span class="bt bt-${T.type}">${H[T.type].label}</span>
        <div class="t-main"><b class="one">${l(Le(T))}</b><div class="t-names">${l(qe(T,o))}</div></div>
        <span class="t-side"><span class="num">${N}点×${T.amount}円</span></span>
        ${a?"":`<button class="icon-btn" data-del="${M}" aria-label="削除">×</button>`}</li>`}).join(""):'<li class="empty">まだ買い目がありません。下で券種と馬を選んで追加してください。</li>',r.querySelectorAll("[data-del]").forEach(T=>{T.onclick=()=>{S(),t.tickets.splice(Number(T.dataset.del),1),d()}});let y=t.tickets.reduce((T,M)=>T+Z(M).length*M.amount,0),k=document.getElementById("grand");k&&(k.innerHTML=t.tickets.length?`買い目の合計 <b>${q(y)}</b>`:""),A()};function f(){let r=document.getElementById("builder");r&&(r.innerHTML=`<button class="btn accent big add-open" id="open-wizard" ${g?"":"disabled"}>＋ 買い目を追加</button>
      ${o.length&&!g?'<p class="muted small center">買い目は枠順が決まってから作れます</p>':""}`,r.querySelector("#open-wizard").onclick=()=>jt(o,t,y=>{S(),t.tickets.push(y),d(),P("買い目に追加しました（下の「予想を保存」で保存されます）")}))}d(),f(),(m=document.getElementById("comment"))==null||m.addEventListener("input",()=>S());let j=document.getElementById("save");j&&(j.onclick=async()=>{t.comment=document.getElementById("comment").value;let r=L;try{await z(j,()=>ee("予想を保存しています…",()=>O(`/api/races/${s.id}/prediction`,{method:"PUT",body:t}),"予想を保存しました")),x.dirty=!1,x.savedOnce=!0,A(),r===L&&G.go(`#/r/${s.id}/all`)}catch(y){P(y.message)}})}var Tt={normal:{label:"通常",hint:"1頭ずつ選ぶ"},nagashi:{label:"ながし",hint:"軸から相手へ"},box:{label:"ボックス",hint:"選んだ馬の全組み合わせ"},formation:{label:"フォーメーション",hint:"着順ごとに複数選ぶ"}};function jt(e,t,a){let s={step:0,type:null,method:null,sel:{p0:[],p1:[],p2:[],axis:[],partners:[],box:[]},amount:100},n=document.createElement("div");n.className="sheet-back",n.innerHTML='<div class="sheet" role="dialog" aria-modal="true" aria-label="買い目を追加"></div>',document.body.appendChild(n),document.body.classList.add("lock");let o=n.firstElementChild,c=()=>{n.remove(),document.body.classList.remove("lock"),document.removeEventListener("keydown",u)},u=d=>{d.key==="Escape"&&c()};document.addEventListener("keydown",u),n.addEventListener("click",d=>{d.target===n&&c()});let b=()=>H[s.type],p=d=>b().ordered?`${d+1}着`:`${d+1}頭目`,g=()=>b().picks===3&&!b().ordered?2:1;function E(){let d=[{id:"type",label:"券種"}];if(!s.type)return[...d,{id:"dummy",label:"馬"},{id:"amount",label:"金額"}];let f=b().picks;if(f===1)d.push({id:"p0",label:"馬",multi:!0});else{if(d.push({id:"method",label:"方式"}),s.method==="normal")for(let j=0;j<f;j++)d.push({id:`p${j}`,label:p(j),multi:!1});if(s.method==="formation")for(let j=0;j<f;j++)d.push({id:`p${j}`,label:p(j),multi:!0});s.method==="nagashi"&&d.push({id:"axis",label:b().ordered?"1着(軸)":"軸",multi:g()>1,max:g()},{id:"partners",label:"相手",multi:!0}),s.method==="box"&&d.push({id:"box",label:"馬",multi:!0}),s.method||d.push({id:"dummy",label:"馬"})}return d.push({id:"amount",label:"金額"}),d}function I(){if(!s.type)return null;let d=b().picks,f=s.sel,j;if(d===1)j={mode:"form",cols:[f.p0]};else if(s.method==="box")j={mode:"box",kind:"box",cols:[f.box]};else if(s.method==="nagashi"){let i=f.axis,m=d===2?[[i[0]],f.partners]:i.length===2?[[i[0]],[i[1]],f.partners]:[[i[0]],f.partners,f.partners];j={mode:"form",kind:"nagashi",axis:i.length,cols:m}}else if(s.method)j={mode:"form",kind:s.method,cols:[f.p0,f.p1,f.p2].slice(0,d)};else return null;if(j.cols.some(i=>!i.length||i.includes(void 0)))return{...j,type:s.type,amount:s.amount,points:0};let h={...j,type:s.type,amount:s.amount,cols:j.cols.map(i=>[...i].sort((m,r)=>m-r))};return s.method==="normal"&&(h.cols=j.cols.map(i=>[...i])),{...h,points:Z(h).length}}function $(){return b().frame?[...new Set(e.map(d=>d.waku))].filter(Boolean).sort((d,f)=>d-f).map(d=>({n:d,waku:d,label:d,name:`${d}枠`,sub:e.filter(f=>f.waku===d).map(f=>`${f.umaban}${f.name}`).join("・")})):e.filter(d=>!d.scratched).map(d=>({n:d.umaban,waku:d.waku,label:d.umaban,name:d.name,sub:`${d.sexAge} ${d.jockey}`,odds:d.odds,ninki:d.ninki,mark:t.marks[d.umaban]}))}function w(d){return s.method==="normal"?["p0","p1","p2"].filter(f=>f!==d).flatMap(f=>s.sel[f]):d==="partners"?s.sel.axis:[]}function A(d){var f;return d.id==="type"?!!s.type:d.id==="method"?!!s.method:d.id==="box"?s.sel.box.length>=(b().frame?1:b().picks):d.id==="amount"?(((f=I())==null?void 0:f.points)||0)>0:s.sel[d.id]?s.sel[d.id].length>0:!1}function S(){var N,C,V,se,B;let d=E(),f=d[s.step],j=I(),h=(j==null?void 0:j.points)||0,i="";if(f.id==="type")i=`<p class="w-q">どの券種を買いますか？</p>
        <div class="bet-types big">${Object.entries(H).map(([v,R])=>`
          <button data-type="${v}" class="bt-tile bt-${v} ${s.type===v?"on":""}" aria-pressed="${s.type===v}"><b>${R.label}</b><small>${St[v]}</small></button>`).join("")}</div>`;else if(f.id==="method"){let v=Object.entries(Tt);i=`<p class="w-q">${b().label}の買い方を選んでください</p>
        <div class="methods">${v.map(([R,K])=>`<button data-method="${R}" class="method ${s.method===R?"on":""}" aria-pressed="${s.method===R}">
          <b>${K.label}</b><small>${R==="nagashi"?b().ordered?"1着を軸に相手へ":`軸${g()>1?"1〜2頭":"1頭"}から相手へ`:K.hint}</small></button>`).join("")}</div>`}else if(f.id==="amount"){let v=qe(j,e);i=`<p class="w-q">1点あたりの金額</p>
        <div class="amount-big">
          <button data-step="-100" aria-label="100円減らす">−</button>
          <label><input type="number" id="w-amount" min="100" step="100" value="${s.amount}" inputmode="numeric"><span>円</span></label>
          <button data-step="100" aria-label="100円増やす">＋</button>
        </div>
        <div class="quick">${[100,200,500,1e3,3e3,5e3].map(R=>`<button class="chip ${s.amount===R?"on":""}" data-amt="${R}">${R.toLocaleString()}円</button>`).join("")}</div>
        <div class="w-summary">
          <div><span class="bt bt-${s.type}">${b().label}</span><b>${l(Le(j))}</b></div>
          ${v?`<div class="t-names">${l(v)}</div>`:""}
          <div class="w-total"><span>${h}点 × ${s.amount.toLocaleString()}円</span><b>${q(h*s.amount)}</b></div>
        </div>`}else{let v=s.sel[f.id],R=w(f.id),K=$().filter(D=>D.mark&&!R.includes(D.n));i=`<div class="w-qrow"><p class="w-q">${f.id==="axis"?`軸にする馬を選んでください${f.max>1?"（1〜2頭）":""}`:f.id==="partners"?"相手の馬を選んでください（複数可）":f.id==="box"?`ボックスにする${b().frame?"枠":"馬"}を選んでください（${b().frame?1:b().picks}頭以上）`:`${f.label}の${b().frame?"枠":"馬"}を選んでください${f.multi?"（複数可）":""}`}</p>
          ${f.multi&&K.length?'<button class="btn small" id="w-marks">印の馬</button>':""}
          ${f.multi&&f.id!=="axis"?`<button class="btn small" id="w-all">${v.length?"解除":"全部"}</button>`:""}</div>
        <div class="pick-list">${$().map(D=>{let Be=v.includes(D.n),at=R.includes(D.n);return`<button class="pick-row ${Be?"on":""}" data-n="${D.n}" ${at?"disabled":""} aria-pressed="${Be}">
            <span class="uma w${D.waku}">${D.label}</span>
            <span class="pr-main"><span class="pr-name">${D.mark?ie(D.mark):""}${l(D.name)}</span><span class="pr-sub">${l(D.sub)}</span></span>
            ${D.odds!=null?`<span class="pr-odds"><b>${D.odds}</b><small>${D.ninki?`${D.ninki}人気`:""}</small></span>`:""}
            <span class="pr-check ${f.multi?"":"radio"}"></span>
          </button>`}).join("")}</div>`}let m=s.step===d.length-1,y=o.dataset.step===`${s.step}:${f.id}`&&(C=(N=o.querySelector(".sheet-body"))==null?void 0:N.scrollTop)!=null?C:0;o.dataset.step=`${s.step}:${f.id}`,o.innerHTML=`
      <div class="sheet-head">
        <button class="icon-btn" id="w-close" aria-label="閉じる">×</button>
        <b>買い目を追加</b>
        <span class="w-pts">${s.type&&f.id!=="type"?`${b().label} ${h}点`:""}</span>
      </div>
      <ol class="w-steps">${d.map((v,R)=>`<li class="${R===s.step?"now":R<s.step?"done":""}">${l(v.label)}</li>`).join("")}</ol>
      <div class="sheet-body">${i}</div>
      <div class="sheet-foot">
        <button class="btn" id="w-back">${s.step===0?"やめる":"← 戻る"}</button>
        <button class="btn ${m?"accent":"primary"} grow" id="w-next" ${A(f)?"":"disabled"}>${m?`買い目に追加（${q(h*s.amount)}）`:"次へ →"}</button>
      </div>`,o.querySelector(".sheet-body").scrollTop=y;let k=v=>{s.step+=v,S()};o.querySelector("#w-close").onclick=c,o.querySelector("#w-back").onclick=()=>s.step===0?c():k(-1),o.querySelector("#w-next").onclick=()=>{if(!m)return k(1);let v=I();delete v.points,a(v),c()},o.querySelectorAll("[data-type]").forEach(v=>{v.onclick=()=>{s.type!==v.dataset.type&&(s.type=v.dataset.type,s.method=H[s.type].picks===1?null:s.method,Object.keys(s.sel).forEach(R=>{s.sel[R]=[]})),S()}}),o.querySelectorAll("[data-method]").forEach(v=>{v.onclick=()=>{s.method!==v.dataset.method&&(s.method=v.dataset.method,Object.keys(s.sel).forEach(R=>{s.sel[R]=[]})),S()}}),o.querySelectorAll(".pick-row").forEach(v=>{v.onclick=()=>{let R=Number(v.dataset.n),K=s.sel[f.id],ce=K.indexOf(R);f.multi?ce>=0?K.splice(ce,1):(!f.max||K.length<f.max||K.shift(),K.push(R)):s.sel[f.id]=ce>=0?[]:[R],S()}});let T=f.id?w(f.id):[];(V=o.querySelector("#w-marks"))==null||V.addEventListener("click",()=>{s.sel[f.id]=$().filter(v=>v.mark&&!T.includes(v.n)).map(v=>v.n),S()}),(se=o.querySelector("#w-all"))==null||se.addEventListener("click",()=>{s.sel[f.id]=s.sel[f.id].length?[]:$().filter(v=>!T.includes(v.n)).map(v=>v.n),S()});let M=v=>{s.amount=Math.min(1e5,Math.max(100,Math.round(Number(v)/100)*100||100)),S()};(B=o.querySelector("#w-amount"))==null||B.addEventListener("change",v=>M(v.target.value)),o.querySelectorAll("[data-step]").forEach(v=>{v.onclick=()=>M(s.amount+Number(v.dataset.step))}),o.querySelectorAll("[data-amt]").forEach(v=>{v.onclick=()=>M(v.dataset.amt)})}S()}var It={"◎":5,"○":4,"▲":3,"△":2,"☆":1,"✓":1},Ke=["#ffd23f","#3fa9f5","#ff4f8b","#12b76a","#9b6bff","#ff9f1c"],Mt=["#ffd23f","#3fa9f5","#ff4f8b","#12b76a","#9b6bff","#ff9f1c","#00b8d9","#e8590c","#495057"],ae=(e="")=>{if(e&&typeof e=="object"){if(e.color)return e.color;e=e.id||e.userId||""}return Ke[[...String(e)].reduce((t,a)=>t+a.charCodeAt(0),0)%Ke.length]};function At(e){var d,f,j;let{race:t}=e,a=h=>{var i;return(i=t.entries)==null?void 0:i.find(m=>fe(m)===String(h))},s=h=>{var i,m,r;return(r=(m=(i=t.result)==null?void 0:i.order)==null?void 0:m.find(y=>y.umaban===Number(h)))==null?void 0:r.rank},n=h=>{let i=s(h);return i?`<em class="rank r${Math.min(i,4)}">${i}着</em>`:""},o=h=>{var m;let i=a(h);return(i==null?void 0:i.umaban)!=null?`<span class="uma w${(m=i.waku)!=null?m:""}">${i.umaban}</span>`:'<span class="uma w0 tbd">未</span>'},c=document.getElementById("pane"),u=e.predictions.some(h=>h.settled),b=[...e.predictions].sort((h,i)=>{var m,r;return(u?i.ret-i.invest-(h.ret-h.invest):0)||(((m=h.user)==null?void 0:m.id)===x.me.id?-1:((r=i.user)==null?void 0:r.id)===x.me.id?1:0)||String(i.updatedAt).localeCompare(String(h.updatedAt))}),p={};for(let h of e.predictions)for(let[i,m]of Object.entries(h.marks||{}))p[i]||(p[i]={n:i,pt:0,marks:[]}),p[i].pt+=It[m]||0,p[i].marks.push({m,who:((d=h.user)==null?void 0:d.name)||""});let g=Object.values(p).sort((h,i)=>i.pt-h.pt).slice(0,5),E=((f=g[0])==null?void 0:f.pt)||1,I=e.predictions.reduce((h,i)=>h+(i.invest||0),0),$=e.predictions.reduce((h,i)=>h+(i.ret||0),0),w=e.predictions.filter(h=>h.settled&&h.ret>0).length,A=g.length?`
    <section class="card consensus">
      <div class="cs-head"><h2>みんなの評価</h2>
        <span class="cs-stats">${e.predictions.length}人${u?`・的中${w}人・払戻計 ${q($)}`:I?`・購入計 ${q(I)}`:""}</span></div>
      <ol class="cs-list">${g.map((h,i)=>{var m;return`
        <li class="${i===0?"first":""}">
          <span class="cs-no">${i+1}</span>
          ${o(h.n)}
          <span class="cs-main">
            <span class="cs-name"><b class="one">${l(((m=a(h.n))==null?void 0:m.name)||"")}</b>${n(h.n)}</span>
            <span class="cs-bar"><i style="width:${Math.round(h.pt/E*100)}%"></i></span>
          </span>
          <span class="cs-marks">${h.marks.sort((r,y)=>J.indexOf(r.m)-J.indexOf(y.m)).map(r=>`<span title="${l(r.who)}">${ie(r.m)}</span>`).join("")}</span>
          <b class="cs-pt">${h.pt}<small>pt</small></b>
        </li>`}).join("")}</ol>
      <p class="hint">◎5・○4・▲3・△2・☆✓1 で合計した点数です。</p>
    </section>`:"",S=b.map(h=>{var T,M,N,C,V,se;let i=Object.entries(h.marks||{}).sort((B,v)=>J.indexOf(B[1])-J.indexOf(v[1])),m=h.settled?h.ret-h.invest:null,r=((T=h.user)==null?void 0:T.id)===x.me.id,y=h.settled&&h.ret>0,k=Math.max(0,...h.tickets.flatMap(B=>(B.hits||[]).map(v=>v.pay)));return`<article class="card member ${r?"mine":""} ${y?"hit":""}">
      <header class="m-head">
        <a class="m-avatar" href="#/u/${(M=h.user)==null?void 0:M.id}" style="background:${ae(h.user)}" aria-label="${l((N=h.user)==null?void 0:N.name)}さんのページ">${l((((C=h.user)==null?void 0:C.name)||"?").slice(0,1))}</a>
        <span class="m-who"><b class="one"><a class="who-link" href="#/u/${(V=h.user)==null?void 0:V.id}">${l((se=h.user)==null?void 0:se.name)}</a>${r?'<span class="you">あなた</span>':""}</b><small>${pe(h.updatedAt)} 更新</small></span>
        ${y?`<span class="stamp ${oe(k)}">的中</span>`:""}
        <span class="m-money">${h.settled&&h.tickets.length?`<b class="${m>0?"plus":m<0?"minus":""}">${m>0?"+":""}${q(m)}</b><small>払戻 ${q(h.ret)} / ${q(h.invest)}</small>`:h.tickets.length?`<b>${q(h.invest)}</b><small>${h.tickets.reduce((B,v)=>B+(v.points||0),0)}点</small>`:"<small>買い目なし</small>"}</span>
      </header>
      ${i.length?`<ul class="m-marks">${i.map(([B,v])=>{var R;return`<li>${ie(v)}${o(B)}<span class="one">${l(((R=a(B))==null?void 0:R.name)||"")}</span>${n(B)}</li>`}).join("")}</ul>`:""}
      ${h.tickets.length?`<ul class="ticket-list">${h.tickets.map(B=>`<li class="${B.ret>0?"hit":""}"><span class="bt bt-${B.type}">${H[B.type].label}</span>
        <div class="t-main"><b class="one">${l(Le(B))}</b><div class="t-names">${l(qe(B,t.entries||[]))}</div></div>
        <span class="t-side"><span class="num">${B.points}点×${B.amount}円</span>${B.ret>0?`<span class="pay ${oe(Math.max(...B.hits.map(v=>v.pay)))}">${q(B.ret)}</span>`:""}</span></li>`).join("")}</ul>`:""}
      ${h.comment?`<blockquote class="m-comment">${l(h.comment)}</blockquote>`:""}
    </article>`}).join("");c.innerHTML=`
    ${e.hiddenCount?`<div class="locked"><span class="lock-ico" aria-hidden="true"></span><div><b>あと${e.hiddenCount}人の予想は非公開</b><small>自分の予想を保存するか、発走時刻になると見られます。</small></div>
      ${e.started?"":'<button class="btn primary small" id="go-card">予想する</button>'}</div>`:""}
    ${A}
    ${S||'<div class="card muted">まだ見られる予想がありません。</div>'}`,(j=c.querySelector("#go-card"))==null||j.addEventListener("click",()=>document.querySelector('#tabs [data-tab="card"]').click())}var Rt={tansho:"単勝",fukusho:"複勝",wakuren:"枠連",umaren:"馬連",wide:"ワイド",umatan:"馬単",sanrenpuku:"3連複",sanrentan:"3連単"};function Lt(e){let t=e.race.result,a=document.getElementById("pane"),s=o=>o==="umatan"||o==="sanrentan",n=o=>{var c,u,b;return((c=t.order.find(p=>p.umaban===o))==null?void 0:c.waku)||((b=(u=e.race.entries)==null?void 0:u.find(p=>p.umaban===o))==null?void 0:b.waku)||""};a.innerHTML=`
    <div class="card table-scroll"><h2>着順</h2>
      <table class="list"><thead><tr><th>着</th><th>番</th><th>馬名</th><th class="hide-sm">騎手</th><th>タイム</th><th class="hide-sm">着差</th><th>人気</th><th style="text-align:right">単勝</th></tr></thead>
      <tbody>${t.order.map(o=>{var c,u;return`<tr><td><em class="rank r${Math.min(o.rank||4,4)}">${l(o.rankText||o.rank)}</em></td><td><span class="uma w${o.waku}">${o.umaban}</span></td><td class="horse">${(()=>{var p,g;let b=(g=(p=e.race.entries)==null?void 0:p.find(E=>E.umaban===o.umaban))==null?void 0:g.horseId;return b?`<a class="horse-link" href="${l(ne.horse(b))}" target="_blank" rel="noopener">${l(o.name)}</a>`:l(o.name)})()}</td>
        <td class="hide-sm small">${l(o.jockey||"")}</td><td class="num small">${l(o.time||"")}</td><td class="hide-sm small">${l(o.margin||"")}</td>
        <td class="num">${(c=o.ninki)!=null?c:""}</td><td class="num" style="text-align:right">${(u=o.odds)!=null?u:""}</td></tr>`}).join("")}</tbody></table>
    </div>
    ${Object.keys(t.payouts||{}).length?`<div class="card"><h2>払戻</h2>
      <div class="payouts">${Object.entries(t.payouts).map(([o,c])=>`
        <div class="pay-row bt-${o} ${c.some(u=>u.pay>=1e4)?"is-man":""}">
          <span class="bt">${Rt[o]}</span>
          <div class="pay-list">${c.map(u=>`<div class="pay-item">
            <span class="combo">${u.combo.map(b=>`<span class="uma w${o==="wakuren"?b:n(b)}">${b}</span>`).join(`<i>${s(o)?"→":"-"}</i>`)}</span>
            <span class="pay-amt">${Je(u.pay)}</span>
            <span class="muted small">${u.ninki?`${u.ninki}人気`:""}</span></div>`).join("")}</div>
        </div>`).join("")}</div>
      <p class="hint pay-legend"><span class="pay p2">1,000円〜</span><span class="pay p3">5,000円〜</span><span class="pay p4">10,000円〜（万馬券）</span></p>
    </div>`:'<div class="notice">払戻はまだ確定していません。</div>'}`}var qt=["パドック","返し馬","馬場","オッズ","感想"];function Bt(e){var j,h,i;let t=document.getElementById("pane"),{race:a}=e,s=x.me.id,n=a.postAt?Date.parse(a.postAt):null,o=[...e.comments].sort((m,r)=>String(m.createdAt).localeCompare(String(r.createdAt))),c=(m,r)=>new Date(m).toLocaleString("ja-JP",{timeZone:"Asia/Tokyo",...r}),u=m=>c(m,{hour:"numeric",minute:"2-digit"}),b=m=>c(m,{month:"numeric",day:"numeric",weekday:"short"}),p="",g=null,E=null,I=!1;for(let m of o){let r=Date.parse(m.createdAt),y=b(m.createdAt);y!==E&&(p+=`<li class="tk-sep"><span>${y}</span></li>`,E=y,g=null),n&&!I&&r>=n&&(p+='<li class="tk-sep post"><span>発走</span></li>',I=!0,g=null);let k=m.userId===s,T=g===m.userId,M=/^【(.+?)】\s*/.exec(m.text),N=M?m.text.slice(M[0].length):m.text;p+=`<li class="tk ${k?"mine":""} ${T?"cont":""}">
      ${k?"":`<a class="tk-av" href="#/u/${m.userId}" style="background:${ae(m.user||m.userId)}" aria-label="${l((j=m.user)==null?void 0:j.name)}さんのページ">${T?"":l((((h=m.user)==null?void 0:h.name)||"?").slice(0,1))}</a>`}
      <div class="tk-body">
        ${T||k?"":`<b class="tk-name">${l((i=m.user)==null?void 0:i.name)}</b>`}
        <div class="tk-row">
          <div class="tk-bubble" ${k||x.me.isAdmin?"data-can-del":""}>${M?`<span class="tk-tag">${l(M[1])}</span>`:""}${l(N)}</div>
          <span class="tk-meta">${k||x.me.isAdmin?`<button class="tk-del" data-del="${m.id}" aria-label="このコメントを削除"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12"/></svg></button>`:""}<time>${u(m.createdAt)}</time></span>
        </div>
      </div>
    </li>`,g=m.userId}t.innerHTML=`<div class="card talk">
    ${o.length?`<ul class="tk-list">${p}</ul>`:'<div class="tk-empty"><span class="tk-empty-ico" aria-hidden="true"></span><b>まだコメントがありません</b><small>パドックの気配や馬場のこと、気軽にどうぞ</small></div>'}
    <form id="cform" class="tk-form">
      <div class="tk-tags">${qt.map(m=>`<button type="button" data-tag="${m}">${m}</button>`).join("")}</div>
      <div class="tk-input">
        <span class="tk-tag-sel" hidden></span>
        <textarea name="text" maxlength="500" rows="1" placeholder="コメントを書く" required></textarea>
        <button class="tk-send" aria-label="送信" disabled><svg viewBox="0 0 24 24" width="20" height="20"><path d="M3 20.5 21 12 3 3.5l2.5 7L15 12l-9.5 1.5z" fill="currentColor"/></svg></button>
      </div>
    </form>
  </div>`;let $=document.getElementById("cform"),w=$.text,A=$.querySelector(".tk-send"),S=$.querySelector(".tk-tag-sel"),d="",f=()=>{w.style.height="auto",w.style.height=`${Math.min(w.scrollHeight,140)}px`,A.disabled=!w.value.trim()};w.addEventListener("input",f),$.querySelectorAll("[data-tag]").forEach(m=>m.addEventListener("click",()=>{d=d===m.dataset.tag?"":m.dataset.tag,$.querySelectorAll("[data-tag]").forEach(r=>r.classList.toggle("on",r.dataset.tag===d)),S.hidden=!d,S.textContent=d,w.focus()})),$.onsubmit=async m=>{if(m.preventDefault(),!w.value.trim())return;let r=L;try{if(await z(A,()=>O(`/api/races/${a.id}/comments`,{method:"POST",body:{text:(d?`【${d}】`:"")+w.value.trim()}})),r!==L)return;await we(a.id,"talk");let y=document.querySelector(".tk-list li:last-child");y==null||y.scrollIntoView({block:"center"})}catch(y){P(y.message),A.disabled=!1}},t.querySelectorAll("[data-del]").forEach(m=>{m.onclick=async()=>{if(!await nt("このコメントを削除しますか？","削除する"))return;let r=L;try{await ee("削除しています…",()=>O(`/api/comments/${m.dataset.del}`,{method:"DELETE"}),"削除しました"),r===L&&we(a.id,"talk")}catch(y){P(y.message)}}})}var ve=[["recovery","回収率",e=>{var t;return(t=e.recovery)!=null?t:-1},e=>U(e.recovery)],["profit","収支",e=>e.profit,e=>`${e.profit>0?"+":""}${q(e.profit)}`],["hitRate","的中率",e=>{var t;return(t=e.hitRate)!=null?t:-1},e=>U(e.hitRate)],["honmei","◎勝率",e=>{var t;return(t=e.honmeiWinRate)!=null?t:-1},e=>U(e.honmeiWinRate)]];async function Ze(e="all"){Q("rank");let t=x.info.today,a=t.slice(0,7),s=t.slice(0,4),n=L,{rows:o}=await te(`/api/ranking?period=${encodeURIComponent(e)}`);if(n!==L)return;let c=[["all","通算"],[s,`${s}年`],[a,`${Number(a.slice(5))}月`]],u=ve.some(i=>i[0]===x.rankSort)?x.rankSort:"recovery",[,b,p,g]=ve.find(i=>i[0]===u),E=[...o].sort((i,m)=>p(m)-p(i)||m.profit-i.profit),I=x.me.id,$=i=>i==null?"-":`${Math.round(i)}%`,w=(i,m="")=>`<a class="r-avatar ${m}" href="#/u/${i.userId}" style="background:${ae(i)}" aria-label="${l(i.name)}さんのページ">${l((i.name||"?").slice(0,1))}</a>`,A=i=>`<span class="${i.profit>0?"plus":i.profit<0?"minus":""}">${i.profit>0?"+":""}${q(i.profit)}</span>`,S=[E[1],E[0],E[2]].map((i,m)=>{if(!i)return'<div class="pd-col empty"></div>';let r=[2,1,3][m];return`<div class="pd-col p${r} ${i.userId===I?"me":""}">
      ${r===1?'<span class="crown" aria-hidden="true"></span>':""}
      ${w(i)}
      <b class="pd-name one">${l(i.name)}</b>
      <span class="pd-val">${g(i)}</span>
      <div class="pd-stand"><span>${r}</span></div>
    </div>`}).join(""),d=o.filter(i=>i.bestPay>0).sort((i,m)=>m.bestPay-i.bestPay)[0],f=o.filter(i=>i.hitRaces>0).sort((i,m)=>m.hitRaces-i.hitRaces)[0],j=o.filter(i=>i.honmeiWin>0).sort((i,m)=>{var r,y;return m.honmeiWin-i.honmeiWin||((r=m.honmeiWinRate)!=null?r:0)-((y=i.honmeiWinRate)!=null?y:0)})[0],h=[d&&`<a class="hl ${oe(d.bestPay)}" href="${d.bestRace?`#/r/${d.bestRace.id}/all`:"#/rank"}"><small>最高払戻</small><b>${q(d.bestPay)}</b><span class="one">${l(d.name)}${d.bestRace?`・${l(d.bestRace.venue)}${d.bestRace.raceNo}R`:""}</span></a>`,f&&`<div class="hl"><small>的中数</small><b>${f.hitRaces}<em>回</em></b><span class="one">${l(f.name)}</span></div>`,j&&`<div class="hl"><small>◎的中</small><b>${j.honmeiWin}<em>回</em></b><span class="one">${l(j.name)}</span></div>`].filter(Boolean);_.innerHTML=`
    <div class="seg">${c.map(([i,m])=>`<a class="${i===e?"on":""}" href="#/rank/${i}">${m}</a>`).join("")}</div>
    ${o.length?`
    <section class="card podium-card">
      <div class="pc-head"><h2>ランキング</h2><span>${b}順</span></div>
      <div class="podium">${S}</div>
    </section>
    ${h.length?`<div class="hls">${h.join("")}</div>`:""}
    <section class="card">
      <div class="sort-tabs">${ve.map(([i,m])=>`<button class="${i===u?"on":""}" data-sort="${i}">${m}</button>`).join("")}</div>
      <ol class="rk-list">${E.map((i,m)=>{var r;return`<li class="${i.userId===I?"me":""} ${m<3?`t${m+1}`:""}">
        <span class="rk-no">${m+1}</span>
        ${w(i)}
        <span class="rk-main">
          <span class="rk-top"><a class="one who-link" href="#/u/${i.userId}"><b>${l(i.name)}</b></a>${i.userId===I?'<span class="you">あなた</span>':""}</span>
          <span class="rk-bar" title="回収率"><i style="width:${Math.min(100,((r=i.recovery)!=null?r:0)/2)}%"></i><s></s></span>
        </span>
        <span class="rk-val"><b>${g(i)}</b><small>${u==="profit"?`回収 ${U(i.recovery)}`:A(i)}</small></span>
        <span class="rk-stats"><span>${i.races}R</span><span>的中 ${$(i.hitRate)}</span><span>◎勝 ${$(i.honmeiWinRate)}</span><span>◎複 ${$(i.honmeiTop3Rate)}</span></span>
      </li>`}).join("")}</ol>
      <p class="hint">バーは回収率（縦線が100%）。回収率 = 払戻 ÷ 購入額、的中 = 買い目を入れたレースで払戻があった割合、◎勝・◎複 = ◎の馬が1着・3着以内だった割合。</p>
    </section>`:'<div class="card empty-rank"><b>まだランキングがありません</b><p class="muted">結果が確定したレースの予想がたまると表示されます。</p></div>'}`,_.querySelectorAll("[data-sort]").forEach(i=>i.addEventListener("click",()=>{x.rankSort=i.dataset.sort,Ze(e)}))}var Te="keiba-board-theme";function Xe(e=(()=>{try{return localStorage.getItem(Te)||"auto"}catch{return"auto"}})()){e==="auto"?delete document.documentElement.dataset.theme:document.documentElement.dataset.theme=e;for(let t of document.styleSheets){let a;try{a=t.cssRules}catch{continue}for(let s of a){if(!(s instanceof CSSMediaRule))continue;let n=s.__kbMedia||(/prefers-color-scheme:\s*dark/.test(s.media.mediaText)?s.media.mediaText:null);n&&(s.__kbMedia=n,s.media.mediaText=e==="dark"?"all":e==="light"?"not all":n)}}}Xe();var je=e=>`${e>0?"+":e<0?"−":""}${Math.abs(e||0).toLocaleString("ja-JP")}円`,et=e=>{let t=Math.abs(e||0),a=t>=1e4?`${(t/1e4).toFixed(t>=1e5?0:1).replace(/\.0$/,"")}万`:t.toLocaleString("ja-JP");return`${e>0?"+":e<0?"−":"±"}${a}`},Nt=e=>{if(!e)return"";let t=new Date(e);return`${t.getFullYear()}年${t.getMonth()+1}月から参加`};function Ct(e){let t=Math.max(1,...e.map(s=>Math.abs(s.profit)));return`<div class="mchart" role="img" aria-label="月ごとの収支">${e.map(s=>{let n=Math.round(Math.abs(s.profit)/t*100),o=s.profit>0?"up":s.profit<0?"down":"zero",c=`${Number(s.month.slice(5))}月 ${s.races?`${je(s.profit)}（${s.races}R・購入 ${q(s.invest)}・払戻 ${q(s.ret)}）`:"予想なし"}`;return`<div class="mc-col ${o}" tabindex="0" title="${l(c)}" aria-label="${l(c)}">
      <div class="mc-half up">${s.profit>0?`<i style="height:${n}%"></i>`:""}</div>
      <div class="mc-half down">${s.profit<0?`<i style="height:${n}%"></i>`:""}</div>
      <b>${s.races?et(s.profit):"—"}</b><small>${Number(s.month.slice(5))}月</small>
    </div>`}).join("")}</div>`}async function $e(e){let t=e===x.me.id;Q(t?"me":"member");let a=L,s=await te(`/api/users/${e}`);if(a!==L)return;let n=s.user;document.getElementById("page-title").textContent=t?"マイページ":`${n.name}さん`;let o=x.mpPeriod||"all",c=s.stats[o],u=ae(n),b=[["収支",`<span class="${c.profit>0?"plus":c.profit<0?"minus":""}">${c.races?je(c.profit):"—"}</span>`,c.races?`購入 ${q(c.invest)}・払戻 ${q(c.ret)}`:"結果が出た予想はまだありません","wide"],["回収率",U(c.recovery),"払戻 ÷ 購入"],["的中率",U(c.hitRate),c.ticketRaces?`${c.hitRaces}/${c.ticketRaces}レース`:""],["◎の勝率",U(c.honmeiWinRate),c.honmei?`${c.honmeiWin}/${c.honmei}回`:""],["◎の複勝率",U(c.honmeiTop3Rate),c.honmei?`${c.honmeiTop3}/${c.honmei}回`:""],["予想したレース",`${c.races}<em>R</em>`,"結果確定分"],["最高払戻",c.bestPay?q(c.bestPay):"—",c.bestRace?`${c.bestRace.venue}${c.bestRace.raceNo}R ${c.bestRace.name}`:"",c.bestRace?`#/r/${c.bestRace.id}/all`:""]],p=s.history.map($=>{let w=$.race,A=new Date(`${w.date}T12:00:00+09:00`),S=$.settled?$.tickets?`<b class="${$.ret-$.invest>0?"plus":$.ret-$.invest<0?"minus":""}">${je($.ret-$.invest)}</b><small>${q($.invest)}→${q($.ret)}</small>`:"<small>印のみ</small>":`<small>${$.started?"結果待ち":"発走前"}</small>${$.tickets?`<small>${q($.invest)}</small>`:""}`,d=$.honmei?`<span class="mh-hon">◎ ${l($.honmei.name||`${$.honmei.umaban}番`)}${$.honmei.rank?`<i class="r${Math.min($.honmei.rank,4)}">${$.honmei.rank}着</i>`:""}</span>`:'<span class="mh-hon muted">◎なし</span>';return`<a class="mh-row" href="#/r/${w.id}/all">
      <span class="mh-date"><b>${A.getMonth()+1}/${A.getDate()}</b><small>${l(w.venue||"")}${w.raceNo}R</small></span>
      <span class="mh-main"><span class="mh-name one">${le(w.grade)}${l(w.name||"")}</span>${d}</span>
      <span class="mh-side">${$.hit?'<span class="stamp sm">的中</span>':""}${S}</span>
    </a>`}).join("");if(_.innerHTML=`
    ${t?"":'<a class="back-pill" href="#/members">‹ メンバー</a>'}
    <section class="card mp-head" style="--mc:${u}">
      <span class="mp-avatar" style="background:${u}">${l(n.name.slice(0,1))}</span>
      <div class="mp-id">
        <h1><span class="one">${l(n.name)}</span>${n.isAdmin?'<span class="badge">管理者</span>':""}${t?'<span class="you">あなた</span>':""}</h1>
        <p class="mp-bio">${n.bio?l(n.bio):t?'<span class="muted">下の「設定」でひとことを書けます</span>':""}</p>
        <small>${[Nt(n.since),`予想 ${s.historyTotal+s.pending}件`,`コメント ${s.comments}件`].filter(Boolean).join("・")}</small>
      </div>
    </section>
    <div class="seg mp-seg">${[["all","全期間"],["year","今年"],["month","今月"]].map(([$,w])=>`<button class="${$===o?"on":""}" data-period="${$}">${w}</button>`).join("")}</div>
    <div class="mp-tiles">${b.map(([$,w,A,S])=>{let d=S&&S.startsWith("#")?"a":"div";return`<${d} class="mp-tile ${S==="wide"?"wide":""}" ${d==="a"?`href="${S}"`:""}><small>${$}</small><b>${w}</b>${A?`<span class="one">${l(A).replace(/&lt;\/?em&gt;/g,"")}</span>`:""}</${d}>`}).join("")}</div>
    <section class="card"><h2>月ごとの収支</h2>${Ct(s.monthly)}
      <p class="hint">結果が確定したレースの買い目の収支です。棒にふれると購入額・払戻額が出ます。</p></section>
    <section class="card"><h2>予想の履歴</h2>
      ${p?`<div class="mh-list">${p}</div>`:'<p class="muted">まだ予想がありません。</p>'}
      ${s.pending?`<p class="hint">ほかに発走前の予想が ${s.pending}件あります（発走すると見られます）。</p>`:""}
    </section>
    ${t?`<section class="card mp-settings"><h2>設定</h2>
      <form id="f-profile">
        <label class="field"><span>名前（ログインにも使います）</span><input name="name" maxlength="20" value="${l(n.name)}" required></label>
        <label class="field"><span>ひとこと</span><input name="bio" maxlength="60" value="${l(n.bio||"")}" placeholder="例: 穴党です。ダートが好き"></label>
        <div class="field"><span>アイコンの色</span><div class="swatches">${Mt.map($=>`<button type="button" class="sw ${$===(n.color||"")?"on":""}" data-color="${$}" style="background:${$}" aria-label="色 ${$}"></button>`).join("")}<button type="button" class="sw auto ${n.color?"":"on"}" data-color="" aria-label="おまかせ">自動</button></div></div>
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
      <div class="seg" id="theme-seg">${[["auto","自動"],["light","ライト"],["dark","ダーク"]].map(([$,w])=>`<button class="${$===(localStorage.getItem(Te)||"auto")?"on":""}" data-theme="${$}">${w}</button>`).join("")}</div>
      <div class="mp-sep"></div>
      <button class="btn" id="mp-logout">ログアウト</button>
    </section>`:""}`,_.querySelectorAll("[data-period]").forEach($=>{$.onclick=()=>{x.mpPeriod=$.dataset.period,$e(e)}}),!t)return;let g=document.getElementById("f-profile"),E=n.color||"";g.querySelectorAll("[data-color]").forEach($=>{$.onclick=()=>{E=$.dataset.color,g.querySelectorAll("[data-color]").forEach(w=>w.classList.toggle("on",w===$))}}),g.onsubmit=async $=>{$.preventDefault();try{let w=await z(g.querySelector(".btn.primary"),()=>ee("保存しています…",()=>O("/api/me",{method:"PUT",body:{name:g.name.value,bio:g.bio.value,color:E}}),"プロフィールを保存しました")),A=w.user.name!==x.me.name;x.me={...x.me,...w.user},x.info.user=x.me,W.clear(),A&&P(`次からは「${w.user.name}」でログインしてください`),a===L&&$e(e)}catch(w){P(w.message)}};let I=document.getElementById("f-pin");I.onsubmit=async $=>{$.preventDefault();try{await z(I.querySelector(".btn"),()=>ee("変更しています…",()=>O("/api/me",{method:"PUT",body:{pin:I.pin.value,newPin:I.newPin.value}}),"暗証番号を変えました")),I.reset()}catch(w){P(w.message)}},document.querySelectorAll("#theme-seg [data-theme]").forEach($=>{$.onclick=()=>{try{localStorage.setItem(Te,$.dataset.theme)}catch{}Xe($.dataset.theme),document.querySelectorAll("#theme-seg [data-theme]").forEach(w=>w.classList.toggle("on",w===$))}}),document.getElementById("mp-logout").onclick=()=>document.getElementById("logout").click()}async function Pt(){Q("members");let e=L,t=await te("/api/members");e===L&&(_.innerHTML=`
    <div class="mem-grid">${t.members.map(a=>`<a class="card mem ${a.id===x.me.id?"me":""}" href="#/u/${a.id}">
      <span class="mem-av" style="background:${ae(a)}">${l(a.name.slice(0,1))}</span>
      <span class="mem-main">
        <b class="one">${l(a.name)}${a.isAdmin?'<span class="badge">管理者</span>':""}${a.id===x.me.id?'<span class="you">あなた</span>':""}</b>
        <small class="one">${a.bio?l(a.bio):`予想 ${a.predictions}件`}</small>
      </span>
      <span class="mem-val">${a.races?`<b class="${a.profit>0?"plus":a.profit<0?"minus":""}">${et(a.profit)}</b><small>回収 ${U(a.recovery)}</small>`:"<small>成績なし</small>"}</span>
    </a>`).join("")}</div>
    <p class="hint">名前をタップすると、その人の収支・予想の履歴が見られます。</p>`)}function Dt(e){let t=new Date(`${e}T12:00:00+09:00`),a=(6-t.getUTCDay()+7)%7||7;return t.setUTCDate(t.getUTCDate()+a),t.toISOString().slice(0,10)}async function tt(){if(Q("admin"),!x.me.isAdmin){_.innerHTML='<div class="card">管理者だけが使えます。</div>';return}let e=L,t=await O("/api/admin/status");if(e!==L)return;_.innerHTML=`
    <div class="card"><h2>手動で取得</h2>
      ${t.fetchEnabled?'<p class="muted small">自動取得は有効です。通常は操作不要です。</p>':'<div class="notice">自動取得は無効です（FETCH_ENABLED=0）。</div>'}
      <form id="f-list" class="row"><input type="date" name="date" value="${x.info.today}" style="width:auto"><button class="btn">この日のレース一覧を取得</button></form>
      <form id="f-race" class="row" style="margin-top:10px"><input name="raceId" placeholder="race_id（12桁）" style="width:180px" inputmode="numeric">
        <select name="kind" style="width:auto"><option value="all">出馬表+オッズ+近5走+結果</option><option value="shutuba">出馬表</option><option value="odds">オッズ</option><option value="result">結果</option><option value="past">近5走</option></select>
        <button class="btn">取得</button></form>
    </div>
    ${window.KB_API?`<div class="card"><h2>出走予定馬の確認</h2>
      <p class="muted small">netkeiba から何が返ってきているかを調べます（保存はしません）。結果をコピーして送ってください。</p>
      <form id="f-probe" class="row"><input type="date" name="date" value="${Dt(x.info.today)}" style="width:auto"><button class="btn">調べる</button></form>
      <div id="probe-out"></div></div>`:""}
    <div class="card"><h2>次に取得する予定</h2>
      <div class="log">${t.pending.map(n=>`<div>${l(n.kind)} ${l(n.id||n.date)}</div>`).join("")||'<span class="muted">なし</span>'}</div></div>
    <div class="card"><h2>取得ログ</h2>
      <div class="log">${t.log.map(n=>`<div class="${n.level==="error"?"error":""}">${pe(n.at)} ${l(n.message)}</div>`).join("")||'<span class="muted">まだありません</span>'}</div></div>
    <div class="card"><h2>メンバー</h2>
      <ul class="comments">${t.users.map(n=>`<li class="row"><b>${l(n.name)}</b>${n.isAdmin?'<span class="badge">管理者</span>':""}<span class="spacer"></span>
        <button class="btn small" data-reset="${n.id}" data-name="${l(n.name)}">暗証番号を再設定</button></li>`).join("")}</ul></div>`;let a=async(n,o)=>{let c=L;try{let u=await z(o,()=>ee("netkeiba から取得しています…（数十秒かかることがあります）",()=>O("/api/admin/fetch",{method:"POST",body:n})));P(`✓ ${u.message}`),c===L&&tt()}catch(u){P(u.message)}},s=document.getElementById("f-probe");s&&(s.onsubmit=async n=>{n.preventDefault();let o=s.querySelector("button");try{let c=await z(o,()=>ee("netkeiba を調べています…",()=>O("/api/admin/probe",{method:"POST",body:{date:s.date.value}}))),u=document.getElementById("probe-out");u.innerHTML=`<pre class="probe">${l(c.report)}</pre><button class="btn small" id="probe-copy">結果をコピー</button>`,document.getElementById("probe-copy").onclick=async()=>{try{await navigator.clipboard.writeText(c.report),P("✓ コピーしました")}catch{let p=document.createRange();p.selectNodeContents(u.querySelector("pre")),getSelection().removeAllRanges(),getSelection().addRange(p),P("選択しました。コピーしてください")}}}catch(c){P(c.message)}}),document.getElementById("f-list").onsubmit=n=>{n.preventDefault(),a({kind:"list",date:n.target.date.value},n.target.querySelector("button"))},document.getElementById("f-race").onsubmit=n=>{n.preventDefault(),a({kind:n.target.kind.value,id:n.target.raceId.value.trim()},n.target.querySelector("button"))},_.querySelectorAll("[data-reset]").forEach(n=>{n.onclick=async()=>{let o=await ot(`${n.dataset.name} さんの新しい暗証番号（4〜8桁）`,{inputmode:"numeric"});if(o)try{await O(`/api/admin/users/${n.dataset.reset}/reset-pin`,{method:"POST",body:{pin:o}}),P("再設定しました")}catch(c){P(c.message)}}})}})();
