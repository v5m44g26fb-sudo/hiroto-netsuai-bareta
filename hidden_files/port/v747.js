/* ===== v747: X real-app pass - explore tabs on the search screen, notifications restyle, Grok as a plain tab ===== */
(function(){
 if(window.__v747) return; window.__v747=true;
 var view=document.querySelector("#v-x"); if(!view) return;
 var appbar=view.querySelector(".appbar");
 function toast(m){
  var t=document.querySelector("#v738-toast");
  if(t){ t.textContent=m; t.style.opacity="1"; if(t._tt) clearTimeout(t._tt); t._tt=setTimeout(function(){ t.style.opacity="0"; },1900); }
  else if(window.toast) toast(m);
 }
 var GEAR='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#0f1419" stroke-width="1.7"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.8l1.2 2.7 2.9-.7 1 2.8 2.9.7-.4 3 2.3 1.9-1.9 2.3 1 2.8-2.9.7-1 2.8-2.9-.7L12 21.2l-1.2-2.7-2.9.7-1-2.8-2.9-.7.4-3L2.1 10.8l1.9-2.3-1-2.8 2.9-.7 1-2.8 2.9.7z" stroke-linejoin="round"/></svg>';
 var st=document.createElement("style");
 st.textContent="#v747-xtabs{display:none;border-bottom:1px solid #eff3f4;background:#fff}"
  +"#v747-xtabs button{flex:none;background:none;border:none;padding:11px 13px;font-size:14.5px;color:#536471;cursor:pointer;font-family:inherit;position:relative;white-space:nowrap}"
  +"#v747-xtabs button.act{color:#0f1419;font-weight:900}"
  +"#v747-xtabs button.act::after{content:'';position:absolute;left:14px;right:14px;bottom:0;height:3.5px;border-radius:2px;background:#0f1419}"
  +"#v747-gear{display:none;margin-left:8px;cursor:pointer;align-items:center}"
  +".appbar.v738-search #v747-gear{display:flex!important}"
  +"#xg-close{display:none!important}"
  +"#x-pane-grok{background:#fff!important;color:#0f1419!important}"
  +"#x-pane-grok .xg-chip{background:#f7f9fa!important;color:#0f1419!important;border-color:#e6ecf0!important}"
  +"#xg-q{background:#f7f9fa!important;color:#0f1419!important;border-color:#e6ecf0!important}"
  +"#xg-send{background:#0f1419!important;color:#fff!important}"
  +"#x-pane-grok svg{stroke:#0f1419!important}"
  +"#v747-nhead{padding:52px 14px 0;border-bottom:1px solid #eff3f4;background:#fff}"
  +"#v747-ntabs{display:flex;margin-top:10px}"
  +"#v747-ntabs button{flex:1;background:none;border:none;padding:10px 0 9px;font-size:14px;color:#536471;cursor:pointer;font-family:inherit;position:relative}"
  +"#v747-ntabs button.act{color:#0f1419;font-weight:900}"
  +"#v747-ntabs button.act::after{content:'';position:absolute;left:16px;right:16px;bottom:0;height:3.5px;border-radius:2px;background:#0f1419}";
 document.head.appendChild(st);
 /* --- A) explore tabs, shown only while searching; gear joins the top bar --- */
 if(appbar){
  var gear=document.createElement("span"); gear.id="v747-gear"; gear.innerHTML=GEAR;
  gear.addEventListener("click", function(){ toast("検索の設定は飾りだよ"); });
  appbar.appendChild(gear);
 }
 var xtabs=view.querySelector(".xtabs");
 var etabs=document.createElement("div"); etabs.id="v747-xtabs";
 etabs.style.display="none";
 etabs.innerHTML='<div style="display:flex;overflow-x:auto">'
  +'<button data-et="top" class="act">話題を検索</button>'
  +'<button data-et="trend">トレンド</button>'
  +'<button data-et="news">ニュース</button>'
  +'<button data-et="sports">スポーツ</button>'
  +'<button data-et="ent">エンタメ</button></div>';
 if(xtabs && xtabs.parentElement) xtabs.parentElement.insertBefore(etabs, xtabs);
 etabs.addEventListener("click", function(e){
  var b=e.target.closest("[data-et]"); if(!b || b.dataset.et==="top") return;
  var t=view.querySelector('[data-xtab="trend"]'); if(t) t.click();
 });
 setInterval(function(){
  var on=appbar && appbar.classList.contains("v738-search");
  etabs.style.display=on?"block":"none";
  if(xtabs) xtabs.style.display=on?"none":"";
 }, 400);
 /* --- B) notifications: real-X header + sub tabs + glyph icons --- */
 var notif=document.querySelector("#x-notif");
 if(notif){
  var ox=document.querySelector("#x-notif-x");
  if(ox && ox.parentElement) ox.parentElement.style.display="none";
  var head=document.createElement("div"); head.id="v747-nhead";
  head.innerHTML='<div style="display:flex;align-items:center;position:relative">'
   +'<img loading="lazy" decoding="async" id="v747-nava" src="assets/nao-avatar4.jpg" width="32" height="32" alt="" style="border-radius:50%;object-fit:cover;cursor:pointer">'
   +'<span style="position:absolute;left:50%;transform:translateX(-50%);font-size:16.5px;font-weight:900">通知</span>'
   +'<span id="v747-ngear" style="margin-left:auto;cursor:pointer;display:flex">'+GEAR+'</span></div>'
   +'<div id="v747-ntabs"><button data-nt="all" class="act"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:-2px;margin-right:5px"><path d="M18 9a6 6 0 1 0-12 0c0 6-2.5 7-2.5 7h17S18 15 18 9z"/><path d="M10 20a2.2 2.2 0 0 0 4 0"/></svg>すべて</button><button data-nt="men">@ツイート</button></div>';
  notif.insertBefore(head, notif.firstChild);
  var nava=head.querySelector("#v747-nava");
  if(nava) nava.addEventListener("click", function(){ if(window.__v738openDrawer) window.__v738openDrawer(); });
  var ngear=head.querySelector("#v747-ngear");
  if(ngear) ngear.addEventListener("click", function(){ toast("通知の設定は飾りだよ"); });
  head.querySelector('[data-nt="men"]').addEventListener("click", function(){
   head.querySelector('[data-nt="all"]').classList.remove("act");
   head.querySelector('[data-nt="men"]').classList.add("act");
   document.querySelectorAll("#x-notif-list > div").forEach(function(r){ r.style.display=/\u8fd4\u4fe1/.test(r.textContent)?"":"none"; });
   var anyF=[...document.querySelectorAll("#x-notif-list > div")].some(function(r){ return r.id!=="v749-empty" && r.style.display!=="none"; });
   var emF=document.querySelector("#v749-empty");
   if(!anyF && !emF){ emF=document.createElement("div"); emF.id="v749-empty"; emF.style.cssText="padding:34px 20px;text-align:center;color:#536471;font-size:13.5px"; emF.textContent="あなたへの返信はまだないよ"; document.querySelector("#x-notif-list").appendChild(emF); }
   if(anyF && emF) emF.remove();
  });
  head.querySelector('[data-nt="all"]').addEventListener("click", function(){
   head.querySelector('[data-nt="men"]').classList.remove("act");
   head.querySelector('[data-nt="all"]').classList.add("act");
   document.querySelectorAll("#x-notif-list > div").forEach(function(r){ r.style.display=""; });
   var emA=document.querySelector("#v749-empty"); if(emA) emA.remove();
  });
  var ICONS={
   "❤️":'<svg width="21" height="21" viewBox="0 0 24 24" fill="#7856ff"><path d="M12 3c.6 3.9 1.7 5.3 5.6 6.1-3.9.8-5 2.2-5.6 6.1-.6-3.9-1.7-5.3-5.6-6.1C10.3 8.3 11.4 6.9 12 3z"/></svg>',
   "💬":'<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#1d9bf0" stroke-width="2"><path d="M21 11.5a8.4 8.4 0 0 1-8.5 8.3c-1.4 0-2.8-.3-4-.9L3 20l1.2-5.2a8.1 8.1 0 0 1-1.2-4.3A8.4 8.4 0 0 1 11.5 2h1A8.4 8.4 0 0 1 21 11.5z"/></svg>',
   "👤":'<svg width="21" height="21" viewBox="0 0 24 24" fill="#1d9bf0"><circle cx="12" cy="8" r="4.2"/><path d="M3.5 20.5c1.2-4 4.4-6 8.5-6s7.3 2 8.5 6z"/></svg>',
   "🔁":'<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#00ba7c" stroke-width="2"><path d="M4 9h11l-3-3M20 15H9l3 3"/></svg>'
  };
  var list=document.querySelector("#x-notif-list");
  if(list && window.MutationObserver){
   new MutationObserver(function(){
    list.querySelectorAll("div").forEach(function(row){
     var s=row.querySelector("span"); if(!s || s.dataset.v747) return;
     var k=(s.textContent||"").trim();
     if(ICONS[k]){ s.dataset.v747="1"; s.innerHTML=ICONS[k]; s.style.flex="none"; s.style.paddingTop="1px"; }
    });
   }).observe(list, {childList:true});
  }
 }
})();
</script>


<script>
