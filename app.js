(()=>{var be="keiba-board-token",fe={get(){try{return localStorage.getItem(be)}catch{return null}},set(e){try{localStorage.setItem(be,e)}catch{}},del(){try{localStorage.removeItem(be)}catch{}}};function Pe(e){let t=window.__kb||(window.__kb={});window.KB_API=async(s,a,n)=>{var c;t.sent=(t.sent||0)+1,t.last=`${s} ${a}`;let o;try{let p=await e(JSON.stringify({method:s,path:a,body:n||null,token:fe.get()}));t.got=(t.got||0)+1;try{o=typeof p=="string"?JSON.parse(p):p}catch{o={status:500,data:{error:`サーバーの返事が読めません: ${String(p).slice(0,200)}`}}}}catch(p){return t.failed=String(p&&p.message||p),{status:500,data:{error:"通信に失敗しました。電波の良いところでもう一度お試しください"}}}return(c=o==null?void 0:o.data)!=null&&c.token&&fe.set(o.data.token),(a==="/api/logout"||(o==null?void 0:o.status)===401&&a!=="/api/login")&&fe.del(),o}}Pe(async e=>{let t=await fetch(window.KB_GAS_URL,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:e,redirect:"follow"});if(!t.ok)throw new Error(`HTTP ${t.status}`);return t.text()});var H={tansho:{label:"単勝",picks:1,ordered:!0},fukusho:{label:"複勝",picks:1,ordered:!0},wakuren:{label:"枠連",picks:2,ordered:!1,frame:!0},umaren:{label:"馬連",picks:2,ordered:!1},wide:{label:"ワイド",picks:2,ordered:!1},umatan:{label:"馬単",picks:2,ordered:!0},sanrenpuku:{label:"3連複",picks:3,ordered:!1},sanrentan:{label:"3連単",picks:3,ordered:!0}};function ct(e,t){return(H[e].ordered?t:[...t].sort((n,o)=>n-o)).join("-")}function De(e,t){if(t===0)return[[]];let s=[];return e.forEach((a,n)=>{let o=e.filter((c,p)=>p!==n);for(let c of De(o,t-1))s.push([a,...c])}),s}function Oe(e,t){if(t===0)return[[]];let s=[];return e.forEach((a,n)=>{for(let o of Oe(e.slice(n+1),t-1))s.push([a,...o])}),s}function Z(e){var o;let t=H[e.type];if(!t)return[];let s=t.picks,a=new Map,n=[];if(e.mode==="box"){let c=[...new Set((((o=e.cols)==null?void 0:o[0])||[]).map(Number))].sort((p,f)=>p-f);if(n=t.ordered?De(c,s):Oe(c,s),t.frame)for(let p of c)n.push([p,p])}else{let c=(e.cols||[]).slice(0,s).map(p=>[...new Set((p||[]).map(Number))]);if(c.length<s)return[];n=[[]];for(let p of c){let f=[];for(let $ of n)for(let E of p)f.push([...$,E]);n=f}n=n.filter(p=>t.frame||new Set(p).size===p.length)}for(let c of n){if(c.some(f=>!Number.isInteger(f)||f<1||f>18))continue;let p=ct(e.type,c);a.has(p)||a.set(p,t.ordered?c:[...c].sort((f,$)=>f-$))}return[...a.values()]}function ve(e){return e.umaban!=null?String(e.umaban):e.horseId?`h:${e.horseId}`:`n:${e.name}`}function ye(e){return!!(e!=null&&e.length)&&e.every(t=>t.umaban!=null)}var D=document.getElementById("app"),g={me:null,info:null,venue:null},i=e=>String(e!=null?e:"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),q=e=>e==null?"-":`${Number(e).toLocaleString("ja-JP")}円`,G=e=>e==null?"-":`${e}%`,Ae=["日","月","火","水","木","金","土"],Ue=e=>{let t=new Date(`${e}T12:00:00+09:00`);return`${t.getMonth()+1}/${t.getDate()}(${Ae[t.getDay()]})`},pe=e=>new Date(e).toLocaleString("ja-JP",{timeZone:"Asia/Tokyo",month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"}),ie=e=>e?`<span class="grade ${i(e)}">${i(e)}</span>`:"";function P(e){let t=document.getElementById("toast");t.textContent=e,t.classList.add("show"),clearTimeout(P.timer),P.timer=setTimeout(()=>t.classList.remove("show"),2500)}var ge=0,_e=null;function He(e){ge=Math.max(0,ge+e);let t=document.getElementById("progress");t&&(clearTimeout(_e),ge>0?_e=setTimeout(()=>t.classList.add("on"),120):t.classList.remove("on"))}async function Q(e,t){e&&(e.disabled=!0,e.classList.add("loading"));try{return await t()}finally{e&&e.isConnected&&(e.disabled=!1,e.classList.remove("loading"))}}function Je({message:e,ok:t="OK",input:s=null}){return new Promise(a=>{let n=document.createElement("div");n.className="dlg",n.innerHTML=`<div class="dlg-back"></div><div class="dlg-box" role="dialog" aria-modal="true">
      <p>${i(e)}</p>
      ${s?`<input class="dlg-in" ${s.inputmode?`inputmode="${s.inputmode}"`:""} autocomplete="off">`:""}
      <div class="dlg-btns"><button class="btn" data-v="0">やめる</button><button class="btn ${t==="削除する"?"danger":"primary"}" data-v="1">${i(t)}</button></div></div>`,document.body.appendChild(n);let o=n.querySelector(".dlg-in"),c=p=>{n.remove(),a(p)};n.querySelector('[data-v="0"]').onclick=()=>c(s?null:!1),n.querySelector(".dlg-back").onclick=()=>c(s?null:!1),n.querySelector('[data-v="1"]').onclick=()=>c(s?o.value.trim()||null:!0),(o||n.querySelector('[data-v="1"]')).focus()})}function ke(e,t){let s=document.createElement("div");s.className="dlg",s.innerHTML=`<div class="dlg-back"></div><div class="dlg-box sheet" role="dialog" aria-modal="true" aria-label="${i(e)}">
    <h2>${i(e)}</h2><div class="sheet-body">${t}</div>
    <div class="dlg-btns"><button class="btn primary" data-v="1">閉じる</button></div></div>`,document.body.appendChild(s);let a=()=>s.remove();s.querySelector(".dlg-back").onclick=a,s.querySelector('[data-v="1"]').onclick=a,s.querySelector('[data-v="1"]').focus()}document.addEventListener("click",e=>{let t=e.target.closest("[data-help]");t&&(e.preventDefault(),t.dataset.help==="bets"&&ke("馬券の種類",nt()),t.dataset.help==="ways"&&ke("買い方のちがい",ot()),t.dataset.help==="marks"&&ke("印の意味",st()))});var rt=(e,t)=>Je({message:e,ok:t}),dt=(e,t={})=>Je({message:e,input:t});async function ee(e,t,s){let a=document.getElementById("busy-pop");a.querySelector("span").textContent=e,a.classList.add("show");try{let n=await t();return a.classList.remove("show"),s&&P(`✓ ${s}`),n}catch(n){throw a.classList.remove("show"),n}}async function _(e,t={}){let s,a;(t.method||"GET")!=="GET"&&W.clear(),t.quiet||He(1);try{if(window.KB_API)({status:s,data:a}=await window.KB_API(t.method||"GET",e,t.body));else{let o=await fetch(e,{method:t.method||"GET",headers:t.body?{"Content-Type":"application/json"}:{},body:t.body?JSON.stringify(t.body):void 0});s=o.status,a=await o.json().catch(()=>({}))}}finally{t.quiet||He(-1)}if(a||(a={}),s===401&&!e.startsWith("/api/login"))throw J.go("#/login",{replace:!0}),new Error(a.error);if(s===404&&a.error==="見つかりません"&&(a.error="サーバー側（GAS）が古いため、この画面はまだ使えません。管理者の人に、GAS の Code.js・index.html を貼り直して「新バージョン」でデプロイしてもらってください。"),s>=400){let o=new Error(a.error||`エラー (${s})`);throw o.data=a,o}return a}var W=new Map,R=0,mt=4e3;async function te(e){let t=W.get(e);if(t!=null&&t.promise)try{return await t.promise}catch{W.delete(e)}else if(t){if(Date.now()-t.at>mt){let a=R;_(e,{quiet:!0}).then(n=>{if(W.set(e,{data:n,at:Date.now()}),a===R&&!g.dirty&&JSON.stringify(n)!==JSON.stringify(t.data)){let o=window.scrollY;xe().then(()=>window.scrollTo(0,o))}}).catch(()=>{})}return t.data}let s=await _(e);return W.set(e,{data:s,at:Date.now()}),s}function Le(e,t=400){setTimeout(()=>{for(let s of e){if(W.has(s))continue;let a=_(s,{quiet:!0}).then(n=>(W.set(s,{data:n,at:Date.now()}),n));a.catch(()=>W.delete(s)),W.set(s,{promise:a})}},t)}var ut={home:"レース",rank:"ランキング",admin:"管理",me:"マイページ",members:"メンバー",member:"メンバー",help:"使い方"};function Y(e){let t=g.me;if(document.getElementById("menu-btn").hidden=!t,document.getElementById("nav-admin").hidden=!(t!=null&&t.isAdmin),document.getElementById("page-title").textContent=ut[e]||"",t){let s=(t.name||"?").slice(0,1);document.getElementById("me-big").textContent=s,document.getElementById("me-big").style.background=ae(t),document.getElementById("me-name").textContent=t.name,document.getElementById("me-role").textContent=t.isAdmin?"管理者":"メンバー"}document.querySelectorAll("[data-nav]").forEach(s=>s.classList.toggle("active",s.dataset.nav===e)),qe()}var V=document.getElementById("drawer"),Re=document.getElementById("menu-btn");function pt(){var e;V.hidden=!1,requestAnimationFrame(()=>V.classList.add("open")),Re.setAttribute("aria-expanded","true"),document.body.classList.add("lock"),(e=V.querySelector(".drawer-panel a, .drawer-panel button"))==null||e.focus({preventScroll:!0})}function qe(){V.hidden||(V.classList.remove("open"),Re.setAttribute("aria-expanded","false"),document.body.classList.remove("lock"),setTimeout(()=>{V.classList.contains("open")||(V.hidden=!0)},200))}Re.onclick=pt;V.addEventListener("click",e=>{e.target.closest("[data-close], a[data-nav]")&&qe()});document.addEventListener("keydown",e=>{e.key==="Escape"&&qe()});document.getElementById("logout").onclick=async()=>{await _("/api/logout",{method:"POST"}),g.me=null,J.go("#/login")};function $t(e){let t=(a,n=14)=>`<span class="sk" style="width:${a};height:${n}px"></span>`,s=(a,n="")=>`<div class="card sk-card ${n}">${a}</div>`;return e==="race"?`<div class="sk-row">${t("42%",36)}${t("26%",36)}</div>
      ${s(`${t("18%",24)}${t("40%",14)}${t("70%",30)}${t("85%",26)}`,"sk-hero")}
      ${s(`<div class="sk-row">${t("22%",44)}${t("22%",44)}${t("22%",44)}${t("22%",44)}</div>`)}
      ${s(Array.from({length:5},()=>`<div class="sk-row">${t("40px",40)}${t("60%",40)}${t("40px",40)}</div>`).join(""))}`:`${s(`<div class="sk-row">${t("30%",48)}${t("30%",48)}${t("30%",48)}</div>`)}
    ${s(`${t("20%",24)}${t("65%",32)}${t("80%",16)}`,"sk-hero")}
    ${s(`${t("50%",22)}`)}${s(`${t("50%",22)}`)}`}async function xe(){let t=(J.get().slice(1)||"/").split("/").filter(Boolean),s=++R;g.dirty=!1;let a=setTimeout(()=>{s===R&&g.me&&(D.innerHTML=$t(t[0]==="r"?"race":"home"))},150);try{if(g.info||(t.length||Le(["/api/home"],0),g.info=await _("/api/me"),g.me=g.info.user),t[0]==="help")return Vt(t[1]);if(!g.me&&t[0]!=="login"){J.go("#/login",{replace:!0});return}return t[0]==="login"?ht():t[0]==="r"?await Se(t[1],t[2]):t[0]==="rank"?await et(t[1]):t[0]==="admin"?await lt():t[0]==="me"?await he(g.me.id):t[0]==="u"&&t[1]?await he(t[1]):t[0]==="members"?await Wt():await vt(t[0]==="d"?t[1]:null)}catch(n){n.message&&s===R&&(D.innerHTML=`<div class="card error">${i(n.message)}</div>`)}finally{clearTimeout(a)}}var J=(()=>{var a,n;let e=(n=(a=window.google)==null?void 0:a.script)==null?void 0:n.history,t=e?"":location.hash,s=()=>{window.scrollTo(0,0),xe()};if(e)e.setChangeHandler(o=>{var c;t=(c=o.location)!=null&&c.hash?`#${o.location.hash}`:"",s()});else{let o=()=>{location.hash!==t&&(t=location.hash,s())};window.addEventListener("popstate",o),window.addEventListener("hashchange",o)}return{get:()=>t,set(o){t=o;try{e?e.replace(null,null,o.slice(1)):history.replaceState(null,"",o)}catch{}},go(o,{replace:c=!1}={}){if(o===t){s();return}t=o;try{e?(c?e.replace:e.push)(null,null,o.slice(1)):history[c?"replaceState":"pushState"](null,"",o)}catch{}s()},start(){window.__kb&&(window.__kb.started=!0),xe()}}})();document.addEventListener("click",e=>{let t=e.target.closest('a[href^="#"]');!t||t.target||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.button||(e.preventDefault(),J.go(t.getAttribute("href")))});window.addEventListener("error",e=>{document.getElementById("boot-loading")&&(D.innerHTML=`<div class="card error">画面の読み込みでエラーが起きました：${i(e.message)}</div>`)});setTimeout(()=>{let e=document.getElementById("boot-loading");e&&(e.textContent="読み込みに時間がかかっています…（通信が遅いか、サーバーでエラーが起きている可能性があります）")},15e3);J.start();function ht(){var t;Y(null);let e=(t=g.info)==null?void 0:t.needPasscode;D.innerHTML=`
  <form class="card login" id="login">
    <h1>🏇 競馬予想ボード</h1>
    <p class="muted small">仲間内で予想を共有するためのページです。初めての人は、名前と暗証番号を決めて登録してください。</p>
    <label class="field"><span>名前（ニックネーム）</span><input name="name" maxlength="20" autocomplete="username" required></label>
    <label class="field"><span>暗証番号（4〜8桁の数字）</span><input name="pin" type="password" inputmode="numeric" pattern="\\d{4,8}" autocomplete="current-password" required></label>
    ${e?'<label class="field"><span>合言葉（初回登録のときだけ）</span><input name="passcode" autocomplete="off"></label>':""}
    <p class="error" id="err"></p>
    <button class="btn primary" style="width:100%">ログイン / 登録</button>
    <a class="login-help" href="#/help">はじめての人へ・使い方を見る</a>
  </form>`,document.getElementById("login").onsubmit=async s=>{s.preventDefault();let a=new FormData(s.target);try{let n=await Q(s.target.querySelector("button"),()=>_("/api/login",{method:"POST",body:Object.fromEntries(a)}));g.me=n.user,g.info.user=n.user,J.go("#/")}catch(n){document.getElementById("err").textContent=n.message}}}var bt={G1:1,G2:2,G3:3,L:4},z=e=>bt[e]||9;function oe(e){return e==null?"":e>=1e4?"p4":e>=5e3?"p3":e>=1e3?"p2":"p1"}var Ve=e=>`<span class="pay ${oe(e)}">${q(e)}</span>${e>=1e4?'<span class="man">万馬券</span>':""}`;function Ye(e){let t=new Date(e).getTime()-Date.now();if(t<=0)return"発走済み";let s=Math.floor(t/6e4);if(s<60)return`締切まであと${s}分`;let a=Math.floor(s/60);return a<24?`締切まであと${a}時間${s%60}分`:`締切まであと${Math.floor(a/24)}日`}var me=new Set((()=>{try{return JSON.parse(sessionStorage.getItem("openVenues")||"[]")}catch{return[]}})()),ft=()=>{try{sessionStorage.setItem("openVenues",JSON.stringify([...me]))}catch{}},Ee="keiba-board-help-tip";async function vt(e){var E,I;Y("home");let t=R,s=await te(`/api/home${e?`?date=${e}`:""}`);if(t!==R)return;let{dates:a,races:n}=s;e=s.date;let o=g.info.today,c=[...new Set(n.map(x=>x.venue))],p=n.filter(x=>z(x.grade)<=3).sort((x,d)=>z(x.grade)-z(d.grade)||x.raceNo-d.raceNo),f=yt(a,e,o),$=!localStorage.getItem(Ee);D.innerHTML=`
    ${f}
    ${$?'<div class="card help-tip"><span class="ht-ic" aria-hidden="true">?</span><a href="#/help"><b>はじめての人へ</b><small>予想のしかた・馬券の種類・用語をまとめました</small></a><button class="ht-x" aria-label="閉じる">×</button></div>':""}
    ${n.length?"":`<div class="card muted">${Ue(e)} のレースはまだ取得されていません。出馬表は通常、開催の2日前（木曜）ごろに出ます。${g.me.isAdmin?'<br><a href="#/admin">管理画面</a>から手動で取得もできます。':""}</div>`}
    ${p.length?`<div class="features">${p.map(kt).join("")}</div>`:""}
    ${(E=s.ahead)!=null&&E.length?`<section class="ahead" aria-label="この先の大レース">
      <h2 class="ahead-h">この先の大レース<small>登録馬が出ています。枠順確定前でも印を付けられます</small></h2>
      <div class="ahead-list">${s.ahead.map(x=>wt(x,o)).join("")}</div></section>`:""}
    ${c.map(x=>{let d=n.filter(h=>h.venue===x),k=[...d].sort((h,S)=>z(h.grade)-z(S.grade)||S.raceNo-h.raceNo).find(h=>h.raceNo===11||h.grade)||d.at(-1),A=d.filter(h=>h.mine).length,j=d.filter(h=>h.hasResult).length,m=`${e}:${x}`;return`<details class="card venue" data-key="${i(m)}" ${me.has(m)?"open":""}>
        <summary>
          <span class="venue-name">${i(x)}</span>
          <span class="v-info">
            <span class="v-sub">${d[0].kai?`${d[0].kai}回${i(x)}${d[0].day}日目 ・ `:""}${j===d.length?"全R確定":j?`${j}/${d.length}R確定`:`${d.length}R`}</span>
            ${k?`<span class="v-main">${k.raceNo}R ${ie(k.grade)}${i(k.name)}</span>`:""}
          </span>
          <span class="v-mine ${A?"on":""}">予想<b>${A}</b>/${d.length}</span>
          <span class="chev" aria-hidden="true"></span>
        </summary>
        <div class="races">${d.map(xt).join("")}</div>
      </details>`}).join("")}`,(I=D.querySelector(".help-tip .ht-x"))==null||I.addEventListener("click",x=>{localStorage.setItem(Ee,"1"),x.target.closest(".help-tip").remove()}),D.querySelectorAll("details.venue").forEach(x=>{x.addEventListener("toggle",()=>{x.open?me.add(x.dataset.key):me.delete(x.dataset.key),ft()})}),Le(p.slice(0,3).map(x=>`/api/races/${x.id}`))}function yt(e,t,s){var E,I;if(!e.length)return'<div class="card muted small">まだレース情報がありません</div>';let a=Math.max(3,Math.min(5,Math.floor((Math.min(innerWidth,980)-120)/64))),n=Math.max(0,e.findIndex(x=>x.date===t)),o=Math.min(Math.max(0,n-Math.floor(a/2)),Math.max(0,e.length-a)),c=e.slice(o,o+a),p=(E=e[n-1])==null?void 0:E.date,f=(I=e[n+1])==null?void 0:I.date,$=x=>{var j;let d=new Date(`${x.date}T12:00:00+09:00`),k=d.getDay(),A=(j=x.top)==null?void 0:j.grade;return`<a class="day ${x.date===t?"on":""} ${x.date===s?"today":""} ${k===0?"sun":k===6?"sat":""}" href="#/d/${x.date}" ${x.date===t?'aria-current="date"':""} aria-label="${d.getMonth()+1}月${d.getDate()}日${A?` ${i(A)}あり`:""}">
      <span class="wd">${x.date===s?"今日":Ae[k]}</span>
      <b><small>${d.getMonth()+1}/</small>${d.getDate()}</b>
      ${A?`<i class="day-g ${i(A)}">${i(A)}</i>`:""}
    </a>`};return`<nav class="datebar" id="dates" aria-label="開催日">
    <a class="day-arrow ${p?"":"off"}" ${p?`href="#/d/${p}"`:'aria-disabled="true"'} aria-label="前の開催日">‹</a>
    <div class="days" style="--n:${c.length}">${c.map($).join("")}</div>
    <a class="day-arrow ${f?"":"off"}" ${f?`href="#/d/${f}"`:'aria-disabled="true"'} aria-label="次の開催日">›</a>
  </nav>`}function gt(e){let t=0;for(let s of String(e||""))t+=/[\x20-\x7e｡-ﾟ]/.test(s)?.55:1;return Math.max(4,Math.round(t*10)/10)}function kt(e){let t=e.hasResult?`<span class="one">1着 <b>${i(e.winner||"")}</b></span>${e.topPay?`<span class="f-pay">3連単 ${Ve(e.topPay)}</span>`:""}`:`<span class="f-count">${e.postAt?Ye(e.postAt):""}</span>${e.favorite?`<span class="one">1番人気 <b>${i(e.favorite)}</b></span>`:""}`;return`<a class="feature g-${i(e.grade)}" href="#/r/${e.id}">
    <div class="f-top"><span class="f-grade">${i(e.grade)}</span><span class="one">${i(e.venue)}${e.raceNo}R　${i(e.startTime||"")}発走　${i(e.course||"")}</span></div>
    <div class="f-name" style="--len:${gt(e.name)}"><span class="one">${i(e.name)}</span></div>
    <div class="f-foot">${t}</div>
    <div class="f-cta"><span class="one">${e.predictionCount?`${e.predictionCount}人が予想中`:"まだ誰も予想していません"}</span>
      <span class="f-btn">${e.hasResult?"結果を見る":e.mine?"予想を見直す":"予想する"} →</span></div>
  </a>`}function wt(e,t){let s=new Date(`${e.date}T12:00:00+09:00`),a=Math.round((s-new Date(`${t}T12:00:00+09:00`))/864e5);return`<a class="ahead-card g-${i(e.grade)}" href="#/r/${e.id}">
    <div class="ah-date"><b>${s.getMonth()+1}/${s.getDate()}</b><span>(${Ae[s.getDay()]})</span><i>あと${a}日</i></div>
    <div class="ah-main">
      <div class="ah-name">${ie(e.grade)}${i(e.name)}</div>
      <div class="ah-meta">${i(e.venue||"")}${e.raceNo}R${e.course?`・${i(e.course)}`:""}${e.headcount?`・${e.drawFixed?"":"登録"}${e.headcount}頭`:""}</div>
    </div>
    <div class="ah-side ${e.mine?"mine":""}">${e.mine?"予想済":e.predictionCount?`<b>${e.predictionCount}</b>人`:"予想する"}</div>
  </a>`}function xt(e){let t=e.hasResult?`<span class="pay ${oe(e.topPay)}">${e.topPay?q(e.topPay):"確定"}</span><small>${e.topPay?"3連単":""}</small>`:`<b>${e.predictionCount}</b><small>人が予想</small>`,s=e.hasResult&&e.winner?`1着 ${i(e.winner)}`:`${i(e.startTime||"")}　${i(e.course||"")}${e.headcount?`　${e.headcount}頭`:""}`;return`<a class="race-item ${z(e.grade)<=3?`ri-${i(e.grade)}`:""}" href="#/r/${e.id}">
    <div class="race-no ${e.mine?"mine":""}" ${e.mine?'title="予想済み"':""}>${e.raceNo}R</div>
    <div class="ri-main"><div class="race-name">${ie(e.grade)}${i(e.name)}</div><div class="race-meta">${s}</div></div>
    <div class="ri-side">${t}</div>
  </a>`}var U=["◎","○","▲","△","☆","✓"],re={card:'<path d="M4 5h16M4 10h16M4 15h16M4 20h10"/>',all:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.2c3 .2 5 2.5 5 5.8"/>',result:'<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4v1.5A3.5 3.5 0 0 0 7.5 11M17 6h3v1.5a3.5 3.5 0 0 1-3.5 3.5M12 14v4M8.5 20.5h7"/>',talk:'<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 3.5V17A2.5 2.5 0 0 1 4 14.5z"/>'},de=(e,t,s,a)=>`<button data-tab="${e}">
  <span class="tab-ico"><svg viewBox="0 0 24 24" aria-hidden="true">${s}</svg>${a?`<span class="cnt">${a}</span>`:""}</span>
  <span class="tab-label">${t}</span></button>`;async function Se(e,t){var h,S,b,l,u,r,v;Y("home");let s=R,a=await te(`/api/races/${e}`),n=a.sameDay||(await te(`/api/races?date=${a.race.date}`)).races;if(s!==R)return;let o=n.filter(w=>w.venue===a.race.venue).sort((w,T)=>w.raceNo-T.raceNo),c=o.findIndex(w=>w.id===e),p=o[c-1],f=o[c+1],{race:$,started:E}=a;document.getElementById("page-title").textContent=`${$.venue}${$.raceNo}R`;let I=a.predictions.find(w=>w.user.id===g.me.id),x={marks:{...(I==null?void 0:I.marks)||{}},tickets:((I==null?void 0:I.tickets)||[]).map(({type:w,mode:T,cols:M,amount:N})=>({type:w,mode:T,cols:M,amount:N})),comment:(I==null?void 0:I.comment)||""};g.savedOnce=!!I;let d=E&&!g.me.isAdmin;t||(t=(h=$.result)!=null&&h.confirmed?"result":"card");let k=$.entries||[],A=(S=$.result)!=null&&S.confirmed?'<span class="status closed">確定</span>':E?'<span class="status closed">発走済み・結果待ち</span>':$.postAt?`<span class="status">${Ye($.postAt)}（${pe($.postAt)}締切）</span>`:"";D.innerHTML=`
    <nav class="subnav" aria-label="レースの移動">
      <a class="back-pill" href="#/d/${$.date}"><span aria-hidden="true">‹</span>${Ue($.date)} ${i($.venue)}</a>
      <span class="race-step">
        ${p?`<a href="#/r/${p.id}" aria-label="前のレース">‹ ${p.raceNo}R</a>`:'<span class="off">‹</span>'}
        <b>${$.raceNo}R</b>
        ${f?`<a href="#/r/${f.id}" aria-label="次のレース">${f.raceNo}R ›</a>`:'<span class="off">›</span>'}
      </span>
    </nav>
    <div class="card race-head hero ${z($.grade)<=3?`hero-${i($.grade)}`:""}">
      <a class="src-link" href="${i($.sourceUrl)}" target="_blank" rel="noopener">元のページ ↗</a>
      ${$.grade?`<span class="hero-grade">${i($.grade)}</span>`:""}<h1><small>${i($.venue)}${$.raceNo}R</small>${i($.name)}</h1>
      <div class="facts">${[$.startTime&&`${$.startTime}発走`,$.course,$.headcount&&`${$.headcount}頭`,($.weather||$.baba)&&[$.weather,$.baba&&`馬場${$.baba}`].filter(Boolean).join("・")].filter(Boolean).map(w=>`<span>${i(w)}</span>`).join("")}</div>
      ${$.conditions?`<div class="sub small">${i($.conditions)}</div>`:""}
      ${It($,E)}
      ${A}
      ${k.length&&!ye(k)?'<span class="status predraw">枠順未確定・出走予定馬</span>':""}
      ${$.oddsUpdatedAt&&!((b=$.result)!=null&&b.confirmed)?`<span class="odds-at">オッズ ${pe($.oddsUpdatedAt)}更新</span>`:""}
    </div>
    <div class="tabs" id="tabs" style="--n:${(u=(l=$.result)==null?void 0:l.order)!=null&&u.length?4:3}">
      ${de("card","出馬表",re.card)}
      ${de("all","みんな",re.all,a.predictions.length+a.hiddenCount)}
      ${(v=(r=$.result)==null?void 0:r.order)!=null&&v.length?de("result","結果",re.result):""}
      ${de("talk","コメント",re.talk,a.comments.length)}
    </div>
    <div id="pane"></div>`;let j={card:()=>je(a,x,d),all:()=>Ct(a),result:()=>Dt(a),talk:()=>_t(a)},m=w=>{j[w]||(w="card"),document.querySelectorAll("#tabs button").forEach(T=>T.classList.toggle("on",T.dataset.tab===w)),j[w](),J.set(`#/r/${e}/${w}`)};document.getElementById("tabs").onclick=w=>{var M;let T=(M=w.target.closest("[data-tab]"))==null?void 0:M.dataset.tab;T&&m(T)},m(t),Le([f,p].filter(Boolean).map(w=>`/api/races/${w.id}`)),!k.length&&t==="card"&&document.getElementById("pane").insertAdjacentHTML("afterbegin",'<div class="notice">出馬表がまだ取得されていません。出走馬が決まると自動で表示されます。</div>')}function Fe(e){return e.rank==null?"fx":e.rank<=3?`f${e.rank}`:e.rank<=5?"f4":"f9"}function Et(e){return e!=null&&e.length?`<span class="form" aria-label="近走の着順 ${e.map(t=>t.rankText||"-").join("、")}">${e.slice(0,5).map(t=>{var s;return`<i class="${Fe(t)}">${(s=t.rank)!=null?s:i((t.rankText||"-").slice(0,1))}</i>`}).join("")}</span>`:'<span class="form none">近走なし</span>'}function St(e){let[t,s,a]=e.split("-");return`${t===g.info.today.slice(0,4)?"":`${t.slice(2)}/`}${Number(s)}/${Number(a)}`}var ne={horse:e=>`https://db.netkeiba.com/horse/${encodeURIComponent(e)}/`,pedigree:e=>`https://db.netkeiba.com/horse/ped/${encodeURIComponent(e)}/`,race:e=>`https://db.netkeiba.com/race/${encodeURIComponent(e)}/`,search:"https://db.netkeiba.com/?pid=horse_top"},Tt=e=>`https://www.youtube.com/results?search_query=${encodeURIComponent(e)}`,jt=/(新馬|未勝利|勝クラス|オープン|以上|歳)$/,ze=e=>!!e&&!jt.test(e.replace(/\s/g,""));function Qe({date:e,venue:t,name:s,raceNo:a}){let[n,o,c]=(e||"").split("-");return ze(s)?`${n||""} ${s}`.trim():`${n?`${n}年${Number(o)}月${Number(c)}日`:""} ${t||""}${a?`${a}R`:""} ${s||""}`.trim()}var X=(e,t,s="")=>`<a class="yt ${s}" href="${i(Tt(e))}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 7.5v9l7.5-4.5z"/></svg>${t}</a>`,ue=(e,t,s="")=>`<a class="ext ${s}" href="${i(e)}" target="_blank" rel="noopener">${t}<span aria-hidden="true">↗</span></a>`;function It(e,t){var n;let s=Number((e.date||"").slice(0,4)),a=[];return(t||(n=e.result)!=null&&n.confirmed)&&a.push(X(Qe(e),"このレースの映像")),ze(e.name)&&s&&(a.push(X(`${s-1} ${e.name}`,`${s-1}年の${e.name}`)),a.push(X(`${e.name} JRA`,"過去の映像を探す"))),a.length?`<div class="vid-links">${a.join("")}</div>`:""}var Te=e=>String(e||"").replace(/[▲△☆◇★\s　]/g,""),Ze=(e,t)=>{let s=Te(e),a=Te(t);return!!s&&!!a&&(s===a||s.startsWith(a)||a.startsWith(s))},Xe=e=>{var t,s;return!!(e.jockey&&((s=(t=e.past)==null?void 0:t[0])!=null&&s.jockey)&&!Ze(e.jockey,e.past[0].jockey))};function Ke(e){var c;if(!e.jockey)return"";let t=(e.past||[]).filter(p=>Ze(p.jockey,e.jockey)),s=t.filter(p=>p.rank===1).length,a=t.filter(p=>p.rank&&p.rank<=3).length,n=(c=e.past)!=null&&c.length?t.length?`この馬では近${e.past.length}走中 ${t.length}回騎乗（${s}勝・3着内${a}回）`:`この馬には近${e.past.length}走で初騎乗`:"",o=Xe(e);return`<div class="jk">
    <span class="jk-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="7" r="3.2"/><path d="M5 21c.5-4.2 3.3-7 7-7s6.5 2.8 7 7"/><path d="M8.5 5.6C9.3 3.9 10.6 3 12 3s2.7.9 3.5 2.6"/></svg></span>
    <div class="jk-main">
      <div class="jk-name"><b>${i(e.jockey)}</b>${o?`<span class="tag-chg">乗り替わり</span><small>前走 ${i(e.past[0].jockey)}</small>`:""}</div>
      ${n?`<small>${n}</small>`:""}
    </div>
    <div class="jk-links">${e.jockeyId?ue(`https://db.netkeiba.com/jockey/${encodeURIComponent(e.jockeyId)}/`,"騎手の成績"):""}${X(`${Te(e.jockey)} 騎手`,"騎手の映像")}</div>
  </div>`}function We(e){return`<div class="pr-links">${e.horseId?`${ue(ne.horse(e.horseId),"全成績・プロフィール")}${ue(ne.pedigree(e.horseId),"血統")}`:ue(ne.search,"netkeiba で馬を探す")}${e.name?X(`${e.name} 競馬`,"この馬の映像"):""}</div>`}function Mt(e,t){return e!=null&&e.length?`<div class="hr-past">${Ke(t)}${e.map((s,a)=>{var n,o;return`
    <div class="pr">
      <span class="pr-rank ${Fe(s)}"><b>${i(s.rankText||"-")}</b>${s.rank?"<small>着</small>":""}</span>
      <div class="pr-body">
        <div class="pr-l1"><span class="pr-when">${a===0?"前走":`${a+1}走前`}</span>${s.raceId?`<a class="one race-link" href="${i(ne.race(s.raceId))}" target="_blank" rel="noopener">${i(s.race)}</a>`:`<b class="one">${i(s.race)}</b>`}${s.grade?ie(s.grade):""}${s.date?X(Qe({date:s.date,venue:s.venue,name:s.race,raceNo:s.raceId?Number(s.raceId.slice(-2)):null}),"映像","sm"):""}</div>
        <div class="pr-meta">${[`${St(s.date)} ${i(s.venue)}`,i(s.course),s.baba&&i(s.baba),`${(n=s.headcount)!=null?n:"-"}頭${(o=s.umaban)!=null?o:"-"}番`,s.ninki&&`<b>${s.ninki}人気</b>`,i(`${s.jockey}${s.weight?` ${s.weight}`:""}`)].filter(Boolean).map(c=>`<span>${c}</span>`).join("")}</div>
        <div class="pr-meta">${[s.time&&`<b>${i(s.time)}</b>`,s.last3f&&`上がり<b>${i(s.last3f)}</b>`,s.passage&&`通過 ${i(s.passage)}`,s.bodyWeight&&i(s.bodyWeight),s.winner&&`${s.rank===1?"2着":"1着"} ${i(s.winner)}${s.margin?`（${i(s.margin)}）`:""}`].filter(Boolean).map(c=>`<span>${c}</span>`).join("")}</div>
      </div>
    </div>`}).join("")}${We(t)}</div>`:`<div class="hr-past">${Ke(t)}<p class="muted small">近走のデータがありません（初出走、またはまだ取得していません）。</p>${We(t)}</div>`}var $e={"◎":"m1","○":"m2","▲":"m3","△":"m4","☆":"m5","✓":"m6"},le=e=>e?`<span class="mk ${$e[e]||""}">${e}</span>`:"";function At(e){return e?U.filter(t=>e[t]).map(t=>`<span class="sm">${le(t)}<b>${e[t]}</b></span>`).join(""):""}var Lt={tansho:"1着",fukusho:"3着以内",wakuren:"1・2着の枠",umaren:"1・2着",wide:"3着内に2頭",umatan:"1着→2着",sanrenpuku:"1〜3着",sanrentan:"1→2→3着"};function Be(e){let t=H[e.type],s=a=>a.join(",");return e.mode==="box"?`BOX ${s(e.cols[0]||[])}`:e.kind==="nagashi"?`軸${e.cols.slice(0,e.axis||1).map(a=>a[0]).join(t.ordered?"→":",")} → ${s(e.cols.at(-1)||[])}`:e.cols.every(a=>a.length===1)?e.cols.map(a=>a[0]).join(t.ordered?"→":"-"):e.cols.map(s).join(" / ")}function Ne(e,t){var o,c,p;if((o=H[e.type])!=null&&o.frame)return"";let s=f=>{var $;return`${f}${(($=t.find(E=>E.umaban===f))==null?void 0:$.name)||""}`};if(e.kind==="nagashi"){let $=`軸 ${e.cols.slice(0,e.axis||1).map(E=>s(E[0])).join((c=H[e.type])!=null&&c.ordered?"→":"・")} → 相手 ${(e.cols.at(-1)||[]).map(s).join("・")}`;return $.length>120?`${$.slice(0,120)}…`:$}let n=e.cols.map(f=>f.map(s).join("・")).join((p=H[e.type])!=null&&p.ordered&&e.mode!=="box"?" → ":" ／ ");return n.length>120?`${n.slice(0,120)}…`:n}function je(e,t,s){var b,l,u;let{race:a,markSummary:n}=e,o=a.entries||[],c=document.getElementById("pane"),p=g.info.uniqueMarks,f=(b=g.openPast||(g.openPast={}))[l=a.id]||(b[l]=new Set),$=g.entrySort||"umaban",E=ye(o),I=[...o].sort((r,v)=>{var w,T;return $==="ninki"?r.scratched-v.scratched||(r.ninki||99)-(v.ninki||99):((w=r.umaban)!=null?w:99)-((T=v.umaban)!=null?T:99)}),x=Math.max(...o.filter(r=>r.odds>0).map(r=>1/r.odds),0),d=r=>r.odds>0&&x?Math.max(4,Math.round(100/r.odds/(100*x)*100)):0,k=I.map(r=>{var M,N,C;let v=ve(r),w=At(n[v]),T=r.ninki&&r.ninki<=3?`pop pop${r.ninki}`:"pop";return`
    <div class="hr ${r.scratched?"scratched":""} ${t.marks[v]?"marked":""} ${f.has(v)?"open":""}" data-row="${i(v)}" tabindex="0" role="button" aria-expanded="${f.has(v)}" aria-label="${i(r.name)}の近走を${f.has(v)?"閉じる":"見る"}">
      ${r.umaban!=null?`<div class="hr-num w${r.waku}"><span class="hr-waku">${(M=r.waku)!=null?M:""}枠</span><b>${r.umaban}</b></div>`:'<div class="hr-num w0 tbd"><span class="hr-waku">枠順</span><b>未定</b></div>'}
      <div class="hr-main">
        <div class="hr-name"><span class="one">${i(r.name)}</span>${r.scratched?'<span class="tag-x">取消</span>':""}</div>
        <div class="hr-sub one">${i(r.sexAge)}・${(N=r.weight)!=null?N:"-"}kg・<b>${i(r.jockey)}</b>${Xe(r)?'<span class="tag-chg sm" title="前走と騎手が違う">替</span>':""}<span class="hide-sm">・${i(r.trainer)}・${i(r.bodyWeight||"")}</span></div>
        <div class="hr-foot">${Et(r.past)}${w?`<span class="summary-marks">${w}</span>`:""}</div>
      </div>
      ${!E&&r.odds==null?"":`<div class="hr-odds"><b>${(C=r.odds)!=null?C:"-"}</b><span class="${T}">${r.ninki?`${r.ninki}人気`:"—"}</span><span class="bar"><i style="width:${d(r)}%"></i></span></div>`}
      <button class="mark-btn ${$e[t.marks[v]]||""}" data-key="${i(v)}" ${s||r.scratched?"disabled":""} aria-label="${i(r.name)}の印">${t.marks[v]||""}</button>
    </div>
    ${f.has(v)?Mt(r.past,r):""}`}).join("");c.innerHTML=`
    ${o.length?`<div class="card entry-card ${E?"":"predraw"}">
      <div class="entry-head">
        <div><b>${E?"出走":"出走予定"} ${o.filter(r=>!r.scratched).length}頭</b><span class="legend">${U.map(le).join("")}</span></div>
        <div class="seg" role="group" aria-label="並び順">
          <button data-sort="umaban" class="${$==="umaban"?"on":""}">馬番順</button>
          <button data-sort="ninki" class="${$==="ninki"?"on":""}">人気順</button>
        </div>
      </div>
      ${E?"":`<div class="predraw-note"><b>枠順が決まる前の出走予定馬です</b>印はもう付けられます。枠順が決まると、付けた印はそのまま馬番に引き継がれます。買い目は枠順確定後に作れます。${a.entrySource==="jra"?`<span class="src-note">JRA公式「特別レース登録馬」より${a.entryNote?`（${i(a.entryNote)}）`:""}。登録馬は出走できる頭数より多いことがあり、騎手は出馬表が出てから入ります。</span>`:""}</div>`}
      <div class="hr-list">${k}</div>
      <p class="hint">右の丸をタップすると印が ${U.join("→")}→なし と変わります（${p.join("")}は1頭ずつ）。馬の行をタップすると近5走が開きます。バーは単勝オッズから見た人気の強さです。<button type="button" class="help-link inline" data-help="marks">印の意味</button></p>
    </div>`:""}
    <div class="card">
      <h2>🎫 買い目</h2>
      <ul class="ticket-list" id="tickets"></ul>
      ${s?"":'<div id="builder"></div>'}
      <label class="field"><span>見解・コメント</span><textarea id="comment" maxlength="1000" ${s?"disabled":""} placeholder="狙い、展開予想など">${i(t.comment)}</textarea></label>
      ${s?'<p class="muted small">発走時刻を過ぎたので変更できません。</p>':'<p class="muted small t-total" id="grand"></p>'}
    </div>
    ${s?"":`<div class="save-dock" id="save-dock">
      <div class="sd-info"><b id="sd-state"></b><small id="sd-sum"></small></div>
      <button class="btn primary big" id="save">予想を保存</button>
    </div>`}`;function A(){var M;let r=document.getElementById("sd-state");if(!r)return;let v=Object.keys(t.marks).length,w=t.tickets.reduce((N,C)=>N+Z(C).length,0),T=t.tickets.reduce((N,C)=>N+Z(C).length*C.amount,0);r.textContent=g.dirty?"● 未保存の変更があります":g.savedOnce?"✓ 保存済み":"まだ保存していません",r.className=g.dirty?"dirty":g.savedOnce?"saved":"",document.getElementById("sd-sum").textContent=`印 ${v}頭${w?`・買い目 ${w}点 ${q(T)}`:""}・コメント${(((M=document.getElementById("comment"))==null?void 0:M.value)||t.comment).trim()?"あり":"なし"}`}function j(){g.dirty=!0,A()}c.querySelectorAll(".hr[data-row]").forEach(r=>{let v=w=>{var N,C;if(w.target.closest(".mark-btn"))return;let T=r.dataset.row;f.has(T)?f.delete(T):f.add(T),t.comment=(C=(N=document.getElementById("comment"))==null?void 0:N.value)!=null?C:t.comment;let M=window.scrollY;je(e,t,s),window.scrollTo(0,M)};r.addEventListener("click",v),r.addEventListener("keydown",w=>{(w.key==="Enter"||w.key===" ")&&w.target===r&&(w.preventDefault(),v(w))})}),c.querySelectorAll("[data-sort]").forEach(r=>{r.onclick=()=>{var v,w;t.comment=(w=(v=document.getElementById("comment"))==null?void 0:v.value)!=null?w:t.comment,g.entrySort=r.dataset.sort,je(e,t,s)}}),c.querySelectorAll(".mark-btn").forEach(r=>{r.onclick=()=>{var T;let v=r.dataset.key;j();let w=U.indexOf(t.marks[v]);for(;;){w++;let M=U[w];if(!M){delete t.marks[v];break}if(!(p.includes(M)&&Object.entries(t.marks).some(([C,F])=>F===M&&C!==v))){t.marks[v]=M;break}}r.textContent=t.marks[v]||"",r.className=`mark-btn ${$e[t.marks[v]]||""}`,(T=r.closest(".hr"))==null||T.classList.toggle("marked",!!t.marks[v]),h()}});let m=()=>{let r=document.getElementById("tickets");r.innerHTML=t.tickets.length?t.tickets.map((T,M)=>{let N=Z(T).length;return`<li><span class="bt bt-${T.type}">${H[T.type].label}</span>
        <div class="t-main"><b class="one">${i(Be(T))}</b><div class="t-names">${i(Ne(T,o))}</div></div>
        <span class="t-side"><span class="num">${N}点×${T.amount}円</span></span>
        ${s?"":`<button class="icon-btn" data-del="${M}" aria-label="削除">×</button>`}</li>`}).join(""):'<li class="empty">まだ買い目がありません。下で券種と馬を選んで追加してください。</li>',r.querySelectorAll("[data-del]").forEach(T=>{T.onclick=()=>{j(),t.tickets.splice(Number(T.dataset.del),1),m()}});let v=t.tickets.reduce((T,M)=>T+Z(M).length*M.amount,0),w=document.getElementById("grand");w&&(w.innerHTML=t.tickets.length?`買い目の合計 <b>${q(v)}</b>`:""),A()};function h(){let r=document.getElementById("builder");r&&(r.innerHTML=`<button class="btn accent big add-open" id="open-wizard" ${E?"":"disabled"}>＋ 買い目を追加</button>
      ${o.length&&!E?'<p class="muted small center">買い目は枠順が決まってから作れます</p>':""}`,r.querySelector("#open-wizard").onclick=()=>qt(o,t,v=>{j(),t.tickets.push(v),m(),P("買い目に追加しました（下の「予想を保存」で保存されます）")}))}m(),h(),(u=document.getElementById("comment"))==null||u.addEventListener("input",()=>j());let S=document.getElementById("save");S&&(S.onclick=async()=>{t.comment=document.getElementById("comment").value;let r=R;try{await Q(S,()=>ee("予想を保存しています…",()=>_(`/api/races/${a.id}/prediction`,{method:"PUT",body:t}),"予想を保存しました")),g.dirty=!1,g.savedOnce=!0,A(),r===R&&J.go(`#/r/${a.id}/all`)}catch(v){P(v.message)}})}var Rt={normal:{label:"通常",hint:"1頭ずつ選ぶ"},nagashi:{label:"ながし",hint:"軸から相手へ"},box:{label:"ボックス",hint:"選んだ馬の全組み合わせ"},formation:{label:"フォーメーション",hint:"着順ごとに複数選ぶ"}};function qt(e,t,s){let a={step:0,type:null,method:null,sel:{p0:[],p1:[],p2:[],axis:[],partners:[],box:[]},amount:100},n=document.createElement("div");n.className="sheet-back",n.innerHTML='<div class="sheet" role="dialog" aria-modal="true" aria-label="買い目を追加"></div>',document.body.appendChild(n),document.body.classList.add("lock");let o=n.firstElementChild,c=()=>{n.remove(),document.body.classList.remove("lock"),document.removeEventListener("keydown",p)},p=m=>{m.key==="Escape"&&c()};document.addEventListener("keydown",p),n.addEventListener("click",m=>{m.target===n&&c()});let f=()=>H[a.type],$=m=>f().ordered?`${m+1}着`:`${m+1}頭目`,E=()=>f().picks===3&&!f().ordered?2:1;function I(){let m=[{id:"type",label:"券種"}];if(!a.type)return[...m,{id:"dummy",label:"馬"},{id:"amount",label:"金額"}];let h=f().picks;if(h===1)m.push({id:"p0",label:"馬",multi:!0});else{if(m.push({id:"method",label:"方式"}),a.method==="normal")for(let S=0;S<h;S++)m.push({id:`p${S}`,label:$(S),multi:!1});if(a.method==="formation")for(let S=0;S<h;S++)m.push({id:`p${S}`,label:$(S),multi:!0});a.method==="nagashi"&&m.push({id:"axis",label:f().ordered?"1着(軸)":"軸",multi:E()>1,max:E()},{id:"partners",label:"相手",multi:!0}),a.method==="box"&&m.push({id:"box",label:"馬",multi:!0}),a.method||m.push({id:"dummy",label:"馬"})}return m.push({id:"amount",label:"金額"}),m}function x(){if(!a.type)return null;let m=f().picks,h=a.sel,S;if(m===1)S={mode:"form",cols:[h.p0]};else if(a.method==="box")S={mode:"box",kind:"box",cols:[h.box]};else if(a.method==="nagashi"){let l=h.axis,u=m===2?[[l[0]],h.partners]:l.length===2?[[l[0]],[l[1]],h.partners]:[[l[0]],h.partners,h.partners];S={mode:"form",kind:"nagashi",axis:l.length,cols:u}}else if(a.method)S={mode:"form",kind:a.method,cols:[h.p0,h.p1,h.p2].slice(0,m)};else return null;if(S.cols.some(l=>!l.length||l.includes(void 0)))return{...S,type:a.type,amount:a.amount,points:0};let b={...S,type:a.type,amount:a.amount,cols:S.cols.map(l=>[...l].sort((u,r)=>u-r))};return a.method==="normal"&&(b.cols=S.cols.map(l=>[...l])),{...b,points:Z(b).length}}function d(){return f().frame?[...new Set(e.map(m=>m.waku))].filter(Boolean).sort((m,h)=>m-h).map(m=>({n:m,waku:m,label:m,name:`${m}枠`,sub:e.filter(h=>h.waku===m).map(h=>`${h.umaban}${h.name}`).join("・")})):e.filter(m=>!m.scratched).map(m=>({n:m.umaban,waku:m.waku,label:m.umaban,name:m.name,sub:`${m.sexAge} ${m.jockey}`,odds:m.odds,ninki:m.ninki,mark:t.marks[m.umaban]}))}function k(m){return a.method==="normal"?["p0","p1","p2"].filter(h=>h!==m).flatMap(h=>a.sel[h]):m==="partners"?a.sel.axis:[]}function A(m){var h;return m.id==="type"?!!a.type:m.id==="method"?!!a.method:m.id==="box"?a.sel.box.length>=(f().frame?1:f().picks):m.id==="amount"?(((h=x())==null?void 0:h.points)||0)>0:a.sel[m.id]?a.sel[m.id].length>0:!1}function j(){var N,C,F,se,B;let m=I(),h=m[a.step],S=x(),b=(S==null?void 0:S.points)||0,l="";if(h.id==="type")l=`<p class="w-q">どの券種を買いますか？</p>
        <div class="bet-types big">${Object.entries(H).map(([y,L])=>`
          <button data-type="${y}" class="bt-tile bt-${y} ${a.type===y?"on":""}" aria-pressed="${a.type===y}"><b>${L.label}</b><small>${Lt[y]}</small></button>`).join("")}</div>
        <button type="button" class="help-link" data-help="bets">？ 券種のちがい</button>`;else if(h.id==="method"){let y=Object.entries(Rt);l=`<p class="w-q">${f().label}の買い方を選んでください</p>
        <div class="methods">${y.map(([L,K])=>`<button data-method="${L}" class="method ${a.method===L?"on":""}" aria-pressed="${a.method===L}">
          <b>${K.label}</b><small>${L==="nagashi"?f().ordered?"1着を軸に相手へ":`軸${E()>1?"1〜2頭":"1頭"}から相手へ`:K.hint}</small></button>`).join("")}</div>
        <button type="button" class="help-link" data-help="ways">？ 買い方のちがい</button>`}else if(h.id==="amount"){let y=Ne(S,e);l=`<p class="w-q">1点あたりの金額</p>
        <div class="amount-big">
          <button data-step="-100" aria-label="100円減らす">−</button>
          <label><input type="number" id="w-amount" min="100" step="100" value="${a.amount}" inputmode="numeric"><span>円</span></label>
          <button data-step="100" aria-label="100円増やす">＋</button>
        </div>
        <div class="quick">${[100,200,500,1e3,3e3,5e3].map(L=>`<button class="chip ${a.amount===L?"on":""}" data-amt="${L}">${L.toLocaleString()}円</button>`).join("")}</div>
        <div class="w-summary">
          <div><span class="bt bt-${a.type}">${f().label}</span><b>${i(Be(S))}</b></div>
          ${y?`<div class="t-names">${i(y)}</div>`:""}
          <div class="w-total"><span>${b}点 × ${a.amount.toLocaleString()}円</span><b>${q(b*a.amount)}</b></div>
        </div>`}else{let y=a.sel[h.id],L=k(h.id),K=d().filter(O=>O.mark&&!L.includes(O.n));l=`<div class="w-qrow"><p class="w-q">${h.id==="axis"?`軸にする馬を選んでください${h.max>1?"（1〜2頭）":""}`:h.id==="partners"?"相手の馬を選んでください（複数可）":h.id==="box"?`ボックスにする${f().frame?"枠":"馬"}を選んでください（${f().frame?1:f().picks}頭以上）`:`${h.label}の${f().frame?"枠":"馬"}を選んでください${h.multi?"（複数可）":""}`}</p>
          ${h.multi&&K.length?'<button class="btn small" id="w-marks">印の馬</button>':""}
          ${h.multi&&h.id!=="axis"?`<button class="btn small" id="w-all">${y.length?"解除":"全部"}</button>`:""}</div>
        <div class="pick-list">${d().map(O=>{let Ce=y.includes(O.n),it=L.includes(O.n);return`<button class="pick-row ${Ce?"on":""}" data-n="${O.n}" ${it?"disabled":""} aria-pressed="${Ce}">
            <span class="uma w${O.waku}">${O.label}</span>
            <span class="pr-main"><span class="pr-name">${O.mark?le(O.mark):""}${i(O.name)}</span><span class="pr-sub">${i(O.sub)}</span></span>
            ${O.odds!=null?`<span class="pr-odds"><b>${O.odds}</b><small>${O.ninki?`${O.ninki}人気`:""}</small></span>`:""}
            <span class="pr-check ${h.multi?"":"radio"}"></span>
          </button>`}).join("")}</div>`}let u=a.step===m.length-1,v=o.dataset.step===`${a.step}:${h.id}`&&(C=(N=o.querySelector(".sheet-body"))==null?void 0:N.scrollTop)!=null?C:0;o.dataset.step=`${a.step}:${h.id}`,o.innerHTML=`
      <div class="sheet-head">
        <button class="icon-btn" id="w-close" aria-label="閉じる">×</button>
        <b>買い目を追加</b>
        <span class="w-pts">${a.type&&h.id!=="type"?`${f().label} ${b}点`:""}</span>
      </div>
      <ol class="w-steps">${m.map((y,L)=>`<li class="${L===a.step?"now":L<a.step?"done":""}">${i(y.label)}</li>`).join("")}</ol>
      <div class="sheet-body">${l}</div>
      <div class="sheet-foot">
        <button class="btn" id="w-back">${a.step===0?"やめる":"← 戻る"}</button>
        <button class="btn ${u?"accent":"primary"} grow" id="w-next" ${A(h)?"":"disabled"}>${u?`買い目に追加（${q(b*a.amount)}）`:"次へ →"}</button>
      </div>`,o.querySelector(".sheet-body").scrollTop=v;let w=y=>{a.step+=y,j()};o.querySelector("#w-close").onclick=c,o.querySelector("#w-back").onclick=()=>a.step===0?c():w(-1),o.querySelector("#w-next").onclick=()=>{if(!u)return w(1);let y=x();delete y.points,s(y),c()},o.querySelectorAll("[data-type]").forEach(y=>{y.onclick=()=>{a.type!==y.dataset.type&&(a.type=y.dataset.type,a.method=H[a.type].picks===1?null:a.method,Object.keys(a.sel).forEach(L=>{a.sel[L]=[]})),j()}}),o.querySelectorAll("[data-method]").forEach(y=>{y.onclick=()=>{a.method!==y.dataset.method&&(a.method=y.dataset.method,Object.keys(a.sel).forEach(L=>{a.sel[L]=[]})),j()}}),o.querySelectorAll(".pick-row").forEach(y=>{y.onclick=()=>{let L=Number(y.dataset.n),K=a.sel[h.id],ce=K.indexOf(L);h.multi?ce>=0?K.splice(ce,1):(!h.max||K.length<h.max||K.shift(),K.push(L)):a.sel[h.id]=ce>=0?[]:[L],j()}});let T=h.id?k(h.id):[];(F=o.querySelector("#w-marks"))==null||F.addEventListener("click",()=>{a.sel[h.id]=d().filter(y=>y.mark&&!T.includes(y.n)).map(y=>y.n),j()}),(se=o.querySelector("#w-all"))==null||se.addEventListener("click",()=>{a.sel[h.id]=a.sel[h.id].length?[]:d().filter(y=>!T.includes(y.n)).map(y=>y.n),j()});let M=y=>{a.amount=Math.min(1e5,Math.max(100,Math.round(Number(y)/100)*100||100)),j()};(B=o.querySelector("#w-amount"))==null||B.addEventListener("change",y=>M(y.target.value)),o.querySelectorAll("[data-step]").forEach(y=>{y.onclick=()=>M(a.amount+Number(y.dataset.step))}),o.querySelectorAll("[data-amt]").forEach(y=>{y.onclick=()=>M(y.dataset.amt)})}j()}var Bt={"◎":5,"○":4,"▲":3,"△":2,"☆":1,"✓":1},Ge=["#ffd23f","#3fa9f5","#ff4f8b","#12b76a","#9b6bff","#ff9f1c"],Nt=["#ffd23f","#3fa9f5","#ff4f8b","#12b76a","#9b6bff","#ff9f1c","#00b8d9","#e8590c","#495057"],ae=(e="")=>{if(e&&typeof e=="object"){if(e.color)return e.color;e=e.id||e.userId||""}return Ge[[...String(e)].reduce((t,s)=>t+s.charCodeAt(0),0)%Ge.length]};function Ct(e){var m,h,S;let{race:t}=e,s=b=>{var l;return(l=t.entries)==null?void 0:l.find(u=>ve(u)===String(b))},a=b=>{var l,u,r;return(r=(u=(l=t.result)==null?void 0:l.order)==null?void 0:u.find(v=>v.umaban===Number(b)))==null?void 0:r.rank},n=b=>{let l=a(b);return l?`<em class="rank r${Math.min(l,4)}">${l}着</em>`:""},o=b=>{var u;let l=s(b);return(l==null?void 0:l.umaban)!=null?`<span class="uma w${(u=l.waku)!=null?u:""}">${l.umaban}</span>`:'<span class="uma w0 tbd">未</span>'},c=document.getElementById("pane"),p=e.predictions.some(b=>b.settled),f=[...e.predictions].sort((b,l)=>{var u,r;return(p?l.ret-l.invest-(b.ret-b.invest):0)||(((u=b.user)==null?void 0:u.id)===g.me.id?-1:((r=l.user)==null?void 0:r.id)===g.me.id?1:0)||String(l.updatedAt).localeCompare(String(b.updatedAt))}),$={};for(let b of e.predictions)for(let[l,u]of Object.entries(b.marks||{}))$[l]||($[l]={n:l,pt:0,marks:[]}),$[l].pt+=Bt[u]||0,$[l].marks.push({m:u,who:((m=b.user)==null?void 0:m.name)||""});let E=Object.values($).sort((b,l)=>l.pt-b.pt).slice(0,5),I=((h=E[0])==null?void 0:h.pt)||1,x=e.predictions.reduce((b,l)=>b+(l.invest||0),0),d=e.predictions.reduce((b,l)=>b+(l.ret||0),0),k=e.predictions.filter(b=>b.settled&&b.ret>0).length,A=E.length?`
    <section class="card consensus">
      <div class="cs-head"><h2>みんなの評価</h2>
        <span class="cs-stats">${e.predictions.length}人${p?`・的中${k}人・払戻計 ${q(d)}`:x?`・購入計 ${q(x)}`:""}</span></div>
      <ol class="cs-list">${E.map((b,l)=>{var u;return`
        <li class="${l===0?"first":""}">
          <span class="cs-no">${l+1}</span>
          ${o(b.n)}
          <span class="cs-main">
            <span class="cs-name"><b class="one">${i(((u=s(b.n))==null?void 0:u.name)||"")}</b>${n(b.n)}</span>
            <span class="cs-bar"><i style="width:${Math.round(b.pt/I*100)}%"></i></span>
          </span>
          <span class="cs-marks">${b.marks.sort((r,v)=>U.indexOf(r.m)-U.indexOf(v.m)).map(r=>`<span title="${i(r.who)}">${le(r.m)}</span>`).join("")}</span>
          <b class="cs-pt">${b.pt}<small>pt</small></b>
        </li>`}).join("")}</ol>
      <p class="hint">◎5・○4・▲3・△2・☆✓1 で合計した点数です。</p>
    </section>`:"",j=f.map(b=>{var T,M,N,C,F,se;let l=Object.entries(b.marks||{}).sort((B,y)=>U.indexOf(B[1])-U.indexOf(y[1])),u=b.settled?b.ret-b.invest:null,r=((T=b.user)==null?void 0:T.id)===g.me.id,v=b.settled&&b.ret>0,w=Math.max(0,...b.tickets.flatMap(B=>(B.hits||[]).map(y=>y.pay)));return`<article class="card member ${r?"mine":""} ${v?"hit":""}">
      <header class="m-head">
        <a class="m-avatar" href="#/u/${(M=b.user)==null?void 0:M.id}" style="background:${ae(b.user)}" aria-label="${i((N=b.user)==null?void 0:N.name)}さんのページ">${i((((C=b.user)==null?void 0:C.name)||"?").slice(0,1))}</a>
        <span class="m-who"><b class="one"><a class="who-link" href="#/u/${(F=b.user)==null?void 0:F.id}">${i((se=b.user)==null?void 0:se.name)}</a>${r?'<span class="you">あなた</span>':""}</b><small>${pe(b.updatedAt)} 更新</small></span>
        ${v?`<span class="stamp ${oe(w)}">的中</span>`:""}
        <span class="m-money">${b.settled&&b.tickets.length?`<b class="${u>0?"plus":u<0?"minus":""}">${u>0?"+":""}${q(u)}</b><small>払戻 ${q(b.ret)} / ${q(b.invest)}</small>`:b.tickets.length?`<b>${q(b.invest)}</b><small>${b.tickets.reduce((B,y)=>B+(y.points||0),0)}点</small>`:"<small>買い目なし</small>"}</span>
      </header>
      ${l.length?`<ul class="m-marks">${l.map(([B,y])=>{var L;return`<li>${le(y)}${o(B)}<span class="one">${i(((L=s(B))==null?void 0:L.name)||"")}</span>${n(B)}</li>`}).join("")}</ul>`:""}
      ${b.tickets.length?`<ul class="ticket-list">${b.tickets.map(B=>`<li class="${B.ret>0?"hit":""}"><span class="bt bt-${B.type}">${H[B.type].label}</span>
        <div class="t-main"><b class="one">${i(Be(B))}</b><div class="t-names">${i(Ne(B,t.entries||[]))}</div></div>
        <span class="t-side"><span class="num">${B.points}点×${B.amount}円</span>${B.ret>0?`<span class="pay ${oe(Math.max(...B.hits.map(y=>y.pay)))}">${q(B.ret)}</span>`:""}</span></li>`).join("")}</ul>`:""}
      ${b.comment?`<blockquote class="m-comment">${i(b.comment)}</blockquote>`:""}
    </article>`}).join("");c.innerHTML=`
    ${e.hiddenCount?`<div class="locked"><span class="lock-ico" aria-hidden="true"></span><div><b>あと${e.hiddenCount}人の予想は非公開</b><small>自分の予想を保存するか、発走時刻になると見られます。</small></div>
      ${e.started?"":'<button class="btn primary small" id="go-card">予想する</button>'}</div>`:""}
    ${A}
    ${j||'<div class="card muted">まだ見られる予想がありません。</div>'}`,(S=c.querySelector("#go-card"))==null||S.addEventListener("click",()=>document.querySelector('#tabs [data-tab="card"]').click())}var Pt={tansho:"単勝",fukusho:"複勝",wakuren:"枠連",umaren:"馬連",wide:"ワイド",umatan:"馬単",sanrenpuku:"3連複",sanrentan:"3連単"};function Dt(e){let t=e.race.result,s=document.getElementById("pane"),a=o=>o==="umatan"||o==="sanrentan",n=o=>{var c,p,f;return((c=t.order.find($=>$.umaban===o))==null?void 0:c.waku)||((f=(p=e.race.entries)==null?void 0:p.find($=>$.umaban===o))==null?void 0:f.waku)||""};s.innerHTML=`
    <div class="card table-scroll"><h2>着順</h2>
      <table class="list"><thead><tr><th>着</th><th>番</th><th>馬名</th><th class="hide-sm">騎手</th><th>タイム</th><th class="hide-sm">着差</th><th>人気</th><th style="text-align:right">単勝</th></tr></thead>
      <tbody>${t.order.map(o=>{var c,p;return`<tr><td><em class="rank r${Math.min(o.rank||4,4)}">${i(o.rankText||o.rank)}</em></td><td><span class="uma w${o.waku}">${o.umaban}</span></td><td class="horse">${(()=>{var $,E;let f=(E=($=e.race.entries)==null?void 0:$.find(I=>I.umaban===o.umaban))==null?void 0:E.horseId;return f?`<a class="horse-link" href="${i(ne.horse(f))}" target="_blank" rel="noopener">${i(o.name)}</a>`:i(o.name)})()}</td>
        <td class="hide-sm small">${i(o.jockey||"")}</td><td class="num small">${i(o.time||"")}</td><td class="hide-sm small">${i(o.margin||"")}</td>
        <td class="num">${(c=o.ninki)!=null?c:""}</td><td class="num" style="text-align:right">${(p=o.odds)!=null?p:""}</td></tr>`}).join("")}</tbody></table>
    </div>
    ${Object.keys(t.payouts||{}).length?`<div class="card"><h2>払戻</h2>
      <div class="payouts">${Object.entries(t.payouts).map(([o,c])=>`
        <div class="pay-row bt-${o} ${c.some(p=>p.pay>=1e4)?"is-man":""}">
          <span class="bt">${Pt[o]}</span>
          <div class="pay-list">${c.map(p=>`<div class="pay-item">
            <span class="combo">${p.combo.map(f=>`<span class="uma w${o==="wakuren"?f:n(f)}">${f}</span>`).join(`<i>${a(o)?"→":"-"}</i>`)}</span>
            <span class="pay-amt">${Ve(p.pay)}</span>
            <span class="muted small">${p.ninki?`${p.ninki}人気`:""}</span></div>`).join("")}</div>
        </div>`).join("")}</div>
      <p class="hint pay-legend"><span class="pay p2">1,000円〜</span><span class="pay p3">5,000円〜</span><span class="pay p4">10,000円〜（万馬券）</span></p>
    </div>`:'<div class="notice">払戻はまだ確定していません。</div>'}`}var Ot=["パドック","返し馬","馬場","オッズ","感想"];function _t(e){var S,b,l;let t=document.getElementById("pane"),{race:s}=e,a=g.me.id,n=s.postAt?Date.parse(s.postAt):null,o=[...e.comments].sort((u,r)=>String(u.createdAt).localeCompare(String(r.createdAt))),c=(u,r)=>new Date(u).toLocaleString("ja-JP",{timeZone:"Asia/Tokyo",...r}),p=u=>c(u,{hour:"numeric",minute:"2-digit"}),f=u=>c(u,{month:"numeric",day:"numeric",weekday:"short"}),$="",E=null,I=null,x=!1;for(let u of o){let r=Date.parse(u.createdAt),v=f(u.createdAt);v!==I&&($+=`<li class="tk-sep"><span>${v}</span></li>`,I=v,E=null),n&&!x&&r>=n&&($+='<li class="tk-sep post"><span>発走</span></li>',x=!0,E=null);let w=u.userId===a,T=E===u.userId,M=/^【(.+?)】\s*/.exec(u.text),N=M?u.text.slice(M[0].length):u.text;$+=`<li class="tk ${w?"mine":""} ${T?"cont":""}">
      ${w?"":`<a class="tk-av" href="#/u/${u.userId}" style="background:${ae(u.user||u.userId)}" aria-label="${i((S=u.user)==null?void 0:S.name)}さんのページ">${T?"":i((((b=u.user)==null?void 0:b.name)||"?").slice(0,1))}</a>`}
      <div class="tk-body">
        ${T||w?"":`<b class="tk-name">${i((l=u.user)==null?void 0:l.name)}</b>`}
        <div class="tk-row">
          <div class="tk-bubble" ${w||g.me.isAdmin?"data-can-del":""}>${M?`<span class="tk-tag">${i(M[1])}</span>`:""}${i(N)}</div>
          <span class="tk-meta">${w||g.me.isAdmin?`<button class="tk-del" data-del="${u.id}" aria-label="このコメントを削除"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12"/></svg></button>`:""}<time>${p(u.createdAt)}</time></span>
        </div>
      </div>
    </li>`,E=u.userId}t.innerHTML=`<div class="card talk">
    ${o.length?`<ul class="tk-list">${$}</ul>`:'<div class="tk-empty"><span class="tk-empty-ico" aria-hidden="true"></span><b>まだコメントがありません</b><small>パドックの気配や馬場のこと、気軽にどうぞ</small></div>'}
    <form id="cform" class="tk-form">
      <div class="tk-tags">${Ot.map(u=>`<button type="button" data-tag="${u}">${u}</button>`).join("")}</div>
      <div class="tk-input">
        <span class="tk-tag-sel" hidden></span>
        <textarea name="text" maxlength="500" rows="1" placeholder="コメントを書く" required></textarea>
        <button class="tk-send" aria-label="送信" disabled><svg viewBox="0 0 24 24" width="20" height="20"><path d="M3 20.5 21 12 3 3.5l2.5 7L15 12l-9.5 1.5z" fill="currentColor"/></svg></button>
      </div>
    </form>
  </div>`;let d=document.getElementById("cform"),k=d.text,A=d.querySelector(".tk-send"),j=d.querySelector(".tk-tag-sel"),m="",h=()=>{k.style.height="auto",k.style.height=`${Math.min(k.scrollHeight,140)}px`,A.disabled=!k.value.trim()};k.addEventListener("input",h),d.querySelectorAll("[data-tag]").forEach(u=>u.addEventListener("click",()=>{m=m===u.dataset.tag?"":u.dataset.tag,d.querySelectorAll("[data-tag]").forEach(r=>r.classList.toggle("on",r.dataset.tag===m)),j.hidden=!m,j.textContent=m,k.focus()})),d.onsubmit=async u=>{if(u.preventDefault(),!k.value.trim())return;let r=R;try{if(await Q(A,()=>_(`/api/races/${s.id}/comments`,{method:"POST",body:{text:(m?`【${m}】`:"")+k.value.trim()}})),r!==R)return;await Se(s.id,"talk");let v=document.querySelector(".tk-list li:last-child");v==null||v.scrollIntoView({block:"center"})}catch(v){P(v.message),A.disabled=!1}},t.querySelectorAll("[data-del]").forEach(u=>{u.onclick=async()=>{if(!await rt("このコメントを削除しますか？","削除する"))return;let r=R;try{await ee("削除しています…",()=>_(`/api/comments/${u.dataset.del}`,{method:"DELETE"}),"削除しました"),r===R&&Se(s.id,"talk")}catch(v){P(v.message)}}})}var we=[["recovery","回収率",e=>{var t;return(t=e.recovery)!=null?t:-1},e=>G(e.recovery)],["profit","収支",e=>e.profit,e=>`${e.profit>0?"+":""}${q(e.profit)}`],["hitRate","的中率",e=>{var t;return(t=e.hitRate)!=null?t:-1},e=>G(e.hitRate)],["honmei","◎勝率",e=>{var t;return(t=e.honmeiWinRate)!=null?t:-1},e=>G(e.honmeiWinRate)]];async function et(e="all"){Y("rank");let t=g.info.today,s=t.slice(0,7),a=t.slice(0,4),n=R,{rows:o}=await te(`/api/ranking?period=${encodeURIComponent(e)}`);if(n!==R)return;let c=[["all","通算"],[a,`${a}年`],[s,`${Number(s.slice(5))}月`]],p=we.some(l=>l[0]===g.rankSort)?g.rankSort:"recovery",[,f,$,E]=we.find(l=>l[0]===p),I=[...o].sort((l,u)=>$(u)-$(l)||u.profit-l.profit),x=g.me.id,d=l=>l==null?"-":`${Math.round(l)}%`,k=(l,u="")=>`<a class="r-avatar ${u}" href="#/u/${l.userId}" style="background:${ae(l)}" aria-label="${i(l.name)}さんのページ">${i((l.name||"?").slice(0,1))}</a>`,A=l=>`<span class="${l.profit>0?"plus":l.profit<0?"minus":""}">${l.profit>0?"+":""}${q(l.profit)}</span>`,j=[I[1],I[0],I[2]].map((l,u)=>{if(!l)return'<div class="pd-col empty"></div>';let r=[2,1,3][u];return`<div class="pd-col p${r} ${l.userId===x?"me":""}">
      ${r===1?'<span class="crown" aria-hidden="true"></span>':""}
      ${k(l)}
      <b class="pd-name one">${i(l.name)}</b>
      <span class="pd-val">${E(l)}</span>
      <div class="pd-stand"><span>${r}</span></div>
    </div>`}).join(""),m=o.filter(l=>l.bestPay>0).sort((l,u)=>u.bestPay-l.bestPay)[0],h=o.filter(l=>l.hitRaces>0).sort((l,u)=>u.hitRaces-l.hitRaces)[0],S=o.filter(l=>l.honmeiWin>0).sort((l,u)=>{var r,v;return u.honmeiWin-l.honmeiWin||((r=u.honmeiWinRate)!=null?r:0)-((v=l.honmeiWinRate)!=null?v:0)})[0],b=[m&&`<a class="hl ${oe(m.bestPay)}" href="${m.bestRace?`#/r/${m.bestRace.id}/all`:"#/rank"}"><small>最高払戻</small><b>${q(m.bestPay)}</b><span class="one">${i(m.name)}${m.bestRace?`・${i(m.bestRace.venue)}${m.bestRace.raceNo}R`:""}</span></a>`,h&&`<div class="hl"><small>的中数</small><b>${h.hitRaces}<em>回</em></b><span class="one">${i(h.name)}</span></div>`,S&&`<div class="hl"><small>◎的中</small><b>${S.honmeiWin}<em>回</em></b><span class="one">${i(S.name)}</span></div>`].filter(Boolean);D.innerHTML=`
    <div class="seg">${c.map(([l,u])=>`<a class="${l===e?"on":""}" href="#/rank/${l}">${u}</a>`).join("")}</div>
    ${o.length?`
    <section class="card podium-card">
      <div class="pc-head"><h2>ランキング</h2><span>${f}順</span></div>
      <div class="podium">${j}</div>
    </section>
    ${b.length?`<div class="hls">${b.join("")}</div>`:""}
    <section class="card">
      <div class="sort-tabs">${we.map(([l,u])=>`<button class="${l===p?"on":""}" data-sort="${l}">${u}</button>`).join("")}</div>
      <ol class="rk-list">${I.map((l,u)=>{var r;return`<li class="${l.userId===x?"me":""} ${u<3?`t${u+1}`:""}">
        <span class="rk-no">${u+1}</span>
        ${k(l)}
        <span class="rk-main">
          <span class="rk-top"><a class="one who-link" href="#/u/${l.userId}"><b>${i(l.name)}</b></a>${l.userId===x?'<span class="you">あなた</span>':""}</span>
          <span class="rk-bar" title="回収率"><i style="width:${Math.min(100,((r=l.recovery)!=null?r:0)/2)}%"></i><s></s></span>
        </span>
        <span class="rk-val"><b>${E(l)}</b><small>${p==="profit"?`回収 ${G(l.recovery)}`:A(l)}</small></span>
        <span class="rk-stats"><span>${l.races}R</span><span>的中 ${d(l.hitRate)}</span><span>◎勝 ${d(l.honmeiWinRate)}</span><span>◎複 ${d(l.honmeiTop3Rate)}</span></span>
      </li>`}).join("")}</ol>
      <p class="hint">バーは回収率（縦線が100%）。回収率 = 払戻 ÷ 購入額、的中 = 買い目を入れたレースで払戻があった割合、◎勝・◎複 = ◎の馬が1着・3着以内だった割合。</p>
    </section>`:'<div class="card empty-rank"><b>まだランキングがありません</b><p class="muted">結果が確定したレースの予想がたまると表示されます。</p></div>'}`,D.querySelectorAll("[data-sort]").forEach(l=>l.addEventListener("click",()=>{g.rankSort=l.dataset.sort,et(e)}))}var Ie="keiba-board-theme";function tt(e=(()=>{try{return localStorage.getItem(Ie)||"auto"}catch{return"auto"}})()){e==="auto"?delete document.documentElement.dataset.theme:document.documentElement.dataset.theme=e;for(let t of document.styleSheets){let s;try{s=t.cssRules}catch{continue}for(let a of s){if(!(a instanceof CSSMediaRule))continue;let n=a.__kbMedia||(/prefers-color-scheme:\s*dark/.test(a.media.mediaText)?a.media.mediaText:null);n&&(a.__kbMedia=n,a.media.mediaText=e==="dark"?"all":e==="light"?"not all":n)}}}tt();var Me=e=>`${e>0?"+":e<0?"−":""}${Math.abs(e||0).toLocaleString("ja-JP")}円`,at=e=>{let t=Math.abs(e||0),s=t>=1e4?`${(t/1e4).toFixed(t>=1e5?0:1).replace(/\.0$/,"")}万`:t.toLocaleString("ja-JP");return`${e>0?"+":e<0?"−":"±"}${s}`},Ht=e=>{if(!e)return"";let t=new Date(e);return`${t.getFullYear()}年${t.getMonth()+1}月から参加`};function Kt(e){let t=Math.max(1,...e.map(a=>Math.abs(a.profit)));return`<div class="mchart" role="img" aria-label="月ごとの収支">${e.map(a=>{let n=Math.round(Math.abs(a.profit)/t*100),o=a.profit>0?"up":a.profit<0?"down":"zero",c=`${Number(a.month.slice(5))}月 ${a.races?`${Me(a.profit)}（${a.races}R・購入 ${q(a.invest)}・払戻 ${q(a.ret)}）`:"予想なし"}`;return`<div class="mc-col ${o}" tabindex="0" title="${i(c)}" aria-label="${i(c)}">
      <div class="mc-half up">${a.profit>0?`<i style="height:${n}%"></i>`:""}</div>
      <div class="mc-half down">${a.profit<0?`<i style="height:${n}%"></i>`:""}</div>
      <b>${a.races?at(a.profit):"—"}</b><small>${Number(a.month.slice(5))}月</small>
    </div>`}).join("")}</div>`}async function he(e){let t=e===g.me.id;Y(t?"me":"member");let s=R,a=await te(`/api/users/${e}`);if(s!==R)return;let n=a.user;document.getElementById("page-title").textContent=t?"マイページ":`${n.name}さん`;let o=g.mpPeriod||"all",c=a.stats[o],p=ae(n),f=[["収支",`<span class="${c.profit>0?"plus":c.profit<0?"minus":""}">${c.races?Me(c.profit):"—"}</span>`,c.races?`購入 ${q(c.invest)}・払戻 ${q(c.ret)}`:"結果が出た予想はまだありません","wide"],["回収率",G(c.recovery),"払戻 ÷ 購入"],["的中率",G(c.hitRate),c.ticketRaces?`${c.hitRaces}/${c.ticketRaces}レース`:""],["◎の勝率",G(c.honmeiWinRate),c.honmei?`${c.honmeiWin}/${c.honmei}回`:""],["◎の複勝率",G(c.honmeiTop3Rate),c.honmei?`${c.honmeiTop3}/${c.honmei}回`:""],["予想したレース",`${c.races}<em>R</em>`,"結果確定分"],["最高払戻",c.bestPay?q(c.bestPay):"—",c.bestRace?`${c.bestRace.venue}${c.bestRace.raceNo}R ${c.bestRace.name}`:"",c.bestRace?`#/r/${c.bestRace.id}/all`:""]],$=a.history.map(d=>{let k=d.race,A=new Date(`${k.date}T12:00:00+09:00`),j=d.settled?d.tickets?`<b class="${d.ret-d.invest>0?"plus":d.ret-d.invest<0?"minus":""}">${Me(d.ret-d.invest)}</b><small>${q(d.invest)}→${q(d.ret)}</small>`:"<small>印のみ</small>":`<small>${d.started?"結果待ち":"発走前"}</small>${d.tickets?`<small>${q(d.invest)}</small>`:""}`,m=d.honmei?`<span class="mh-hon">◎ ${i(d.honmei.name||`${d.honmei.umaban}番`)}${d.honmei.rank?`<i class="r${Math.min(d.honmei.rank,4)}">${d.honmei.rank}着</i>`:""}</span>`:'<span class="mh-hon muted">◎なし</span>';return`<a class="mh-row" href="#/r/${k.id}/all">
      <span class="mh-date"><b>${A.getMonth()+1}/${A.getDate()}</b><small>${i(k.venue||"")}${k.raceNo}R</small></span>
      <span class="mh-main"><span class="mh-name one">${ie(k.grade)}${i(k.name||"")}</span>${m}</span>
      <span class="mh-side">${d.hit?'<span class="stamp sm">的中</span>':""}${j}</span>
    </a>`}).join("");if(D.innerHTML=`
    ${t?"":'<a class="back-pill" href="#/members">‹ メンバー</a>'}
    <section class="card mp-head" style="--mc:${p}">
      <span class="mp-avatar" style="background:${p}">${i(n.name.slice(0,1))}</span>
      <div class="mp-id">
        <h1><span class="one">${i(n.name)}</span>${n.isAdmin?'<span class="badge">管理者</span>':""}${t?'<span class="you">あなた</span>':""}</h1>
        <p class="mp-bio">${n.bio?i(n.bio):t?'<span class="muted">下の「設定」でひとことを書けます</span>':""}</p>
        <small>${[Ht(n.since),`予想 ${a.historyTotal+a.pending}件`,`コメント ${a.comments}件`].filter(Boolean).join("・")}</small>
      </div>
    </section>
    <div class="seg mp-seg">${[["all","全期間"],["year","今年"],["month","今月"]].map(([d,k])=>`<button class="${d===o?"on":""}" data-period="${d}">${k}</button>`).join("")}</div>
    <div class="mp-tiles">${f.map(([d,k,A,j])=>{let m=j&&j.startsWith("#")?"a":"div";return`<${m} class="mp-tile ${j==="wide"?"wide":""}" ${m==="a"?`href="${j}"`:""}><small>${d}</small><b>${k}</b>${A?`<span class="one">${i(A).replace(/&lt;\/?em&gt;/g,"")}</span>`:""}</${m}>`}).join("")}</div>
    <section class="card"><h2>月ごとの収支</h2>${Kt(a.monthly)}
      <p class="hint">結果が確定したレースの買い目の収支です。棒にふれると購入額・払戻額が出ます。</p></section>
    <section class="card"><h2>予想の履歴</h2>
      ${$?`<div class="mh-list">${$}</div>`:'<p class="muted">まだ予想がありません。</p>'}
      ${a.pending?`<p class="hint">ほかに発走前の予想が ${a.pending}件あります（発走すると見られます）。</p>`:""}
    </section>
    ${t?`<section class="card mp-settings"><h2>設定</h2>
      <form id="f-profile">
        <label class="field"><span>名前（ログインにも使います）</span><input name="name" maxlength="20" value="${i(n.name)}" required></label>
        <label class="field"><span>ひとこと</span><input name="bio" maxlength="60" value="${i(n.bio||"")}" placeholder="例: 穴党です。ダートが好き"></label>
        <div class="field"><span>アイコンの色</span><div class="swatches">${Nt.map(d=>`<button type="button" class="sw ${d===(n.color||"")?"on":""}" data-color="${d}" style="background:${d}" aria-label="色 ${d}"></button>`).join("")}<button type="button" class="sw auto ${n.color?"":"on"}" data-color="" aria-label="おまかせ">自動</button></div></div>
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
      <div class="seg" id="theme-seg">${[["auto","自動"],["light","ライト"],["dark","ダーク"]].map(([d,k])=>`<button class="${d===(localStorage.getItem(Ie)||"auto")?"on":""}" data-theme="${d}">${k}</button>`).join("")}</div>
      <div class="mp-sep"></div>
      <button class="btn" id="mp-logout">ログアウト</button>
    </section>`:""}`,D.querySelectorAll("[data-period]").forEach(d=>{d.onclick=()=>{g.mpPeriod=d.dataset.period,he(e)}}),!t)return;let E=document.getElementById("f-profile"),I=n.color||"";E.querySelectorAll("[data-color]").forEach(d=>{d.onclick=()=>{I=d.dataset.color,E.querySelectorAll("[data-color]").forEach(k=>k.classList.toggle("on",k===d))}}),E.onsubmit=async d=>{d.preventDefault();try{let k=await Q(E.querySelector(".btn.primary"),()=>ee("保存しています…",()=>_("/api/me",{method:"PUT",body:{name:E.name.value,bio:E.bio.value,color:I}}),"プロフィールを保存しました")),A=k.user.name!==g.me.name;g.me={...g.me,...k.user},g.info.user=g.me,W.clear(),A&&P(`次からは「${k.user.name}」でログインしてください`),s===R&&he(e)}catch(k){P(k.message)}};let x=document.getElementById("f-pin");x.onsubmit=async d=>{d.preventDefault();try{await Q(x.querySelector(".btn"),()=>ee("変更しています…",()=>_("/api/me",{method:"PUT",body:{pin:x.pin.value,newPin:x.newPin.value}}),"暗証番号を変えました")),x.reset()}catch(k){P(k.message)}},document.querySelectorAll("#theme-seg [data-theme]").forEach(d=>{d.onclick=()=>{try{localStorage.setItem(Ie,d.dataset.theme)}catch{}tt(d.dataset.theme),document.querySelectorAll("#theme-seg [data-theme]").forEach(k=>k.classList.toggle("on",k===d))}}),document.getElementById("mp-logout").onclick=()=>document.getElementById("logout").click()}async function Wt(){Y("members");let e=R,t=await te("/api/members");e===R&&(D.innerHTML=`
    <div class="mem-grid">${t.members.map(s=>`<a class="card mem ${s.id===g.me.id?"me":""}" href="#/u/${s.id}">
      <span class="mem-av" style="background:${ae(s)}">${i(s.name.slice(0,1))}</span>
      <span class="mem-main">
        <b><span class="one">${i(s.name)}</span>${s.isAdmin?'<span class="badge">管理者</span>':""}${s.id===g.me.id?'<span class="you">あなた</span>':""}</b>
        <small class="one">${s.bio?i(s.bio):`予想 ${s.predictions}件`}</small>
      </span>
      <span class="mem-val">${s.races?`<b class="${s.profit>0?"plus":s.profit<0?"minus":""}">${at(s.profit)}</b><small>回収 ${G(s.recovery)}</small>`:"<small>成績なし</small>"}</span>
    </a>`).join("")}</div>
    <p class="hint">名前をタップすると、その人の収支・予想の履歴が見られます。</p>`)}var Gt=[["単勝","たんしょう","1着の馬を当てる","1頭",1],["複勝","ふくしょう","3着以内に入る馬を当てる（出走7頭以下は2着以内）","1頭",1],["枠連","わくれん","1着・2着の馬の「枠番号」の組み合わせ（順番は問わない）","2枠",2],["馬連","うまれん","1着・2着の馬の組み合わせ（順番は問わない）","2頭",3],["ワイド","ワイド","3着以内に入る2頭の組み合わせ（順番は問わない）","2頭",2],["馬単","うまたん","1着→2着を順番どおりに当てる","2頭",4],["3連複","さんれんぷく","1〜3着の3頭の組み合わせ（順番は問わない）","3頭",4],["3連単","さんれんたん","1着→2着→3着を順番どおりに当てる","3頭",5]],Ut=[["◎","本命","いちばん勝つと思う馬。1頭だけ"],["○","対抗","本命のライバル。1頭だけ"],["▲","単穴","勝ってもおかしくない3番手。1頭だけ"],["△","連下","2〜3着ならありそうな馬"],["☆","穴","人気はないけど一発ありそうな馬"],["✓","注目","気になる・押さえておきたい馬"]],Jt=[["出馬表（しゅつばひょう）","出走する馬の一覧。枠番・馬番・騎手・斤量などが載ります。"],["枠番・馬番","馬番は1頭ずつの番号、枠番は1〜8の色分けのグループ。木〜金曜に決まります（枠順確定）。"],["特別登録・出走予定馬","大きなレースは約2週間前に出走を希望する馬が登録されます。頭数が多いときは抽選や賞金順で除外されることも。"],["オッズ・人気","オッズは100円が何円になるかの倍率（3.5倍なら350円）。オッズが低い順に1番人気、2番人気…"],["斤量（きんりょう）","馬が背負う重さ（騎手＋道具）。重いほど不利と言われます。"],["芝・ダート","コースの種類。芝は芝生、ダートは砂。得意不得意が分かれます。"],["重賞・G1","G1・G2・G3 は格の高いレース（G1が最高）。L はリステッド（重賞の次の格）。"],["馬場状態","良 → 稍重 → 重 → 不良 の順に、雨などで走りにくい状態。"],["乗り替わり","前のレースと騎手が替わること。この画面では「替」と出ます。"],["近5走","その馬の最近5レースの成績。着順・コース・タイムなどで調子を見ます。"],["払戻（はらいもどし）","当たったときに戻ってくるお金。この画面では100円あたりの金額で出ます。"]],st=()=>`
  <div class="hp-marks">${Ut.map(([e,t,s])=>`<div class="hp-mark"><span class="mk hp-mk ${$e[e]}">${e}</span><b>${t}</b><small>${s}</small></div>`).join("")}</div>
  <p class="hint">印は自分のメモ兼、みんなへの意思表示です。「みんな」タブでは全員の印を点数にして（◎5点・○4点・▲3点…）集計します。</p>`,nt=()=>`
  <div class="hp-bets">${Gt.map(([e,t,s,a,n])=>`<div class="hp-bet"><div class="hp-bet-h"><b>${e}</b><small>${t}</small><span class="hp-stars" aria-label="むずかしさ${n}">${"★".repeat(n)}<s>${"★".repeat(5-n)}</s></span></div><p>${s}</p><small class="muted">選ぶもの: ${a}</small></div>`).join("")}</div>
  <p class="hint">★が多いほど当てるのが難しいぶん、当たったときの払戻が大きくなります。最初は<b>単勝・複勝・ワイド</b>がおすすめ。</p>`,ot=()=>`
  <dl class="hp-dl">
    <dt>通常</dt><dd>1点ずつ選びます。例: 馬連 3-7 → 1点。</dd>
    <dt>ながし</dt><dd>「軸」の馬を決めて、相手を何頭か選びます。例: 馬連 軸3 → 相手 1,5,7 → 3点（3-1, 3-5, 3-7）。</dd>
    <dt>ボックス</dt><dd>選んだ馬の組み合わせを全部買います。例: 3連複 1,3,5,7 ボックス → 4点。</dd>
    <dt>フォーメーション</dt><dd>着順ごとに候補を選びます。例: 3連単 1着 3 / 2着 1,5 / 3着 1,5,7 → 4点。</dd>
  </dl>
  <p class="hint">金額は1点あたり100円単位。「合計 = 点数 × 金額」です。</p>`;function Vt(e){var n;Y("help"),localStorage.setItem(Ee,"1");let t=((n=g.info)==null?void 0:n.reveal)||"after-own",s=t==="always"?"いつでも、みんなの予想を見られます。":t==="after-start"?"他の人の予想は、レースの発走時刻を過ぎると見られます。":"他の人の予想は、自分の予想を保存すると見られるようになります（発走後は全員見られます）。カンニング防止です。",a=(o,c,p,f=!1)=>`<details class="card hp-sec" id="help-${o}" ${f?"open":""}><summary><span>${c}</span><span class="chev" aria-hidden="true"></span></summary><div class="hp-body">${p}</div></details>`;if(D.innerHTML=`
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
    ${a("flow","予想のしかた",`
      <p><b>1. レースを開く</b> トップの日付バーで開催日を選び、競馬場をタップすると12レースが出ます。G1などの重賞は上に大きく出ます。</p>
      <p><b>2. 出馬表で印を付ける</b> 馬の右の丸をタップするたびに ◎→○→▲→△→☆→✓→なし と変わります。馬の行をタップすると<b>近5走・騎手・映像へのリンク</b>が開きます。</p>
      <p><b>3. 買い目を作る</b> 「買い目を追加」から、券種 → 買い方 → 馬 → 金額 の順に選びます。点数と合計金額は自動で計算されます。</p>
      <p><b>4. 保存する</b> 画面の下に出る<b>「予想を保存」</b>のバーを押すまでは保存されません。発走時刻を過ぎると変更できなくなります。</p>
      <p><b>5. 結果</b> レースが終わると払戻を自動で取り込み、当たった買い目に「的中」が付きます。</p>`,!0)}
    ${a("marks","印（しるし）の意味",st())}
    ${a("bets","馬券の種類（券種）",nt())}
    ${a("ways","買い方（通常・ながし・ボックス・フォーメーション）",ot())}
    ${a("share","みんなの予想・コメント",`
      <p>レースの「みんな」タブで、メンバーの印と買い目が見られます。${s}</p>
      <p>「コメント」タブはレースごとの掲示板です。自分のコメントは右のゴミ箱アイコンで消せます。</p>
      <p>名前やアイコンをタップすると、その人のページ（収支・予想の履歴）が開きます。</p>`)}
    ${a("rank","ランキング・マイページの見方",`
      <dl class="hp-dl">
        <dt>収支</dt><dd>払戻の合計 − 購入額の合計。プラスなら勝ち。</dd>
        <dt>回収率</dt><dd>払戻 ÷ 購入額。100%を超えればプラス。</dd>
        <dt>的中率</dt><dd>買い目を入れたレースのうち、払戻があったレースの割合。</dd>
        <dt>◎勝率・◎複勝率</dt><dd>本命（◎）にした馬が1着・3着以内に来た割合。見る目の指標です。</dd>
      </dl>
      <p>マイページでは月ごとの収支グラフ、予想の履歴、名前・ひとこと・色・暗証番号・表示テーマ（ライト/ダーク）の変更ができます。</p>`)}
    ${a("early","枠順が決まる前のレース・この先の大レース",`
      <p>G1などの大きなレースは、約2週間前から<b>出走予定馬（特別登録馬）</b>が出ます。JRA公式の「特別レース登録馬」とnetkeibaから自動で取り込み、トップの<b>「この先の大レース」</b>に出します。</p>
      <p>枠順が決まる前でも印は付けられます。枠順が決まると、付けた印はそのまま馬番に引き継がれます。買い目は枠順確定後（木〜金曜）に作れます。</p>`)}
    ${a("install","スマホのホーム画面に追加する",`
      <p><b>iPhone（Safari）</b> 下の共有ボタン <span class="hp-key">□↑</span> →「ホーム画面に追加」。</p>
      <p><b>Android（Chrome）</b> 右上の <span class="hp-key">⋮</span> →「ホーム画面に追加」または「アプリをインストール」。</p>
      <p class="hint">アプリのように全画面で開けます。ログインは端末に保存されるので、次からは入力不要です。</p>`)}
    ${a("words","競馬用語ミニ辞典",`<dl class="hp-dl">${Jt.map(([o,c])=>`<dt>${o}</dt><dd>${c}</dd>`).join("")}</dl>`)}
    ${a("faq","こまったとき",`
      <dl class="hp-dl">
        <dt>レースが出てこない</dt><dd>出馬表は開催の2日前（木曜）ごろに出ます。大きなレースは「この先の大レース」に先に出ます。取り込みは自動で、少し時間がかかることがあります。</dd>
        <dt>予想が保存されない</dt><dd>下の「予想を保存」を押したか確認してください。発走時刻を過ぎると保存できません。</dd>
        <dt>暗証番号を忘れた</dt><dd>管理者に相談してください。</dd>
        <dt>画面がおかしい</dt><dd>ページを再読み込みしてください。</dd>
      </dl>`)}
    ${g.me?"":'<p class="center"><a class="btn primary" href="#/login">ログイン画面へ</a></p>'}`,e){let o=document.getElementById(`help-${e}`);o&&(o.open=!0,o.scrollIntoView({block:"start"}))}}function Yt(e){let t=new Date(`${e}T12:00:00+09:00`),s=(6-t.getUTCDay()+7)%7||7;return t.setUTCDate(t.getUTCDate()+s),t.toISOString().slice(0,10)}async function lt(){if(Y("admin"),!g.me.isAdmin){D.innerHTML='<div class="card">管理者だけが使えます。</div>';return}let e=R,t=await _("/api/admin/status");if(e!==R)return;D.innerHTML=`
    <div class="card"><h2>手動で取得</h2>
      ${t.fetchEnabled?'<p class="muted small">自動取得は有効です。通常は操作不要です。</p>':'<div class="notice">自動取得は無効です（FETCH_ENABLED=0）。</div>'}
      <form id="f-list" class="row"><input type="date" name="date" value="${g.info.today}" style="width:auto"><button class="btn">この日のレース一覧を取得</button></form>
      <form id="f-race" class="row" style="margin-top:10px"><input name="raceId" placeholder="race_id（12桁）" style="width:180px" inputmode="numeric">
        <select name="kind" style="width:auto"><option value="all">出馬表+オッズ+近5走+結果</option><option value="shutuba">出馬表</option><option value="odds">オッズ</option><option value="result">結果</option><option value="past">近5走</option></select>
        <button class="btn">取得</button></form>
    </div>
    ${window.KB_API?`<div class="card"><h2>出走予定馬の確認</h2>
      <p class="muted small">netkeiba から何が返ってきているかを調べます（保存はしません）。結果をコピーして送ってください。</p>
      <form id="f-probe" class="row"><input type="date" name="date" value="${Yt(g.info.today)}" style="width:auto"><button class="btn">調べる</button></form>
      <div id="probe-out"></div></div>`:""}
    <div class="card"><h2>次に取得する予定</h2>
      <div class="log">${t.pending.map(n=>`<div>${i(n.kind)} ${i(n.id||n.date)}</div>`).join("")||'<span class="muted">なし</span>'}</div></div>
    <div class="card"><h2>取得ログ</h2>
      <div class="log">${t.log.map(n=>`<div class="${n.level==="error"?"error":""}">${pe(n.at)} ${i(n.message)}</div>`).join("")||'<span class="muted">まだありません</span>'}</div></div>
    <div class="card"><h2>メンバー</h2>
      <ul class="comments">${t.users.map(n=>`<li class="row"><b>${i(n.name)}</b>${n.isAdmin?'<span class="badge">管理者</span>':""}<span class="spacer"></span>
        <button class="btn small" data-reset="${n.id}" data-name="${i(n.name)}">暗証番号を再設定</button></li>`).join("")}</ul></div>`;let s=async(n,o)=>{let c=R;try{let p=await Q(o,()=>ee("netkeiba から取得しています…（数十秒かかることがあります）",()=>_("/api/admin/fetch",{method:"POST",body:n})));P(`✓ ${p.message}`),c===R&&lt()}catch(p){P(p.message)}},a=document.getElementById("f-probe");a&&(a.onsubmit=async n=>{n.preventDefault();let o=a.querySelector("button");try{let c=await Q(o,()=>ee("netkeiba を調べています…",()=>_("/api/admin/probe",{method:"POST",body:{date:a.date.value}}))),p=document.getElementById("probe-out");p.innerHTML=`<pre class="probe">${i(c.report)}</pre><button class="btn small" id="probe-copy">結果をコピー</button>`,document.getElementById("probe-copy").onclick=async()=>{try{await navigator.clipboard.writeText(c.report),P("✓ コピーしました")}catch{let $=document.createRange();$.selectNodeContents(p.querySelector("pre")),getSelection().removeAllRanges(),getSelection().addRange($),P("選択しました。コピーしてください")}}}catch(c){P(c.message)}}),document.getElementById("f-list").onsubmit=n=>{n.preventDefault(),s({kind:"list",date:n.target.date.value},n.target.querySelector("button"))},document.getElementById("f-race").onsubmit=n=>{n.preventDefault(),s({kind:n.target.kind.value,id:n.target.raceId.value.trim()},n.target.querySelector("button"))},D.querySelectorAll("[data-reset]").forEach(n=>{n.onclick=async()=>{let o=await dt(`${n.dataset.name} さんの新しい暗証番号（4〜8桁）`,{inputmode:"numeric"});if(o)try{await _(`/api/admin/users/${n.dataset.reset}/reset-pin`,{method:"POST",body:{pin:o}}),P("再設定しました")}catch(c){P(c.message)}}})}})();
