/* ===== v739: her main X profile @nao_0324 - following/followers counts open real-X style lists ===== */
(function(){
 if(window.__v739) return; window.__v739=true;
 var $=function(s){return document.querySelector(s);};
 var $$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s));};
 var VER='<svg width="15" height="15" viewBox="0 0 24 24" fill="#1d9bf0" style="flex:none"><path d="M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.9-.81-3.91s-2.52-1.27-3.91-.81c-.66-1.31-1.91-2.19-3.34-2.19s-2.67.88-3.33 2.19c-1.4-.46-2.91-.2-3.92.81s-1.26 2.52-.8 3.91C1.88 9.33 1 10.57 1 12s.88 2.67 2.19 3.34c-.46 1.39-.21 2.9.8 3.91s2.52 1.26 3.91.81c.67 1.31 1.91 2.19 3.34 2.19s2.68-.88 3.34-2.19c1.39.45 2.9.2 3.91-.81s1.27-2.52.81-3.91c1.31-.67 2.19-1.91 2.19-3.34zm-11.71 4.2L6.8 12.46l1.41-1.42 2.26 2.26 4.8-5.23 1.47 1.36-6.2 6.77z"/></svg>';
 var HIRO={name:"井汲大翔", h:"@193hiroto", img:"assets/ig-avatar.jpg", ver:true};
 var FRIENDS=[
  {name:"ゆい", h:"@yui_s", emoji:"🍓", col:"#e879a0"},
  {name:"みさき", h:"@msa_ki", emoji:"🌊", col:"#7a9cc6"},
  {name:"りな", h:"@rina_rin", emoji:"🎀", col:"#b48ec9"},
  {name:"サウナ友", h:"@sauna_m", emoji:"♨️", col:"#7ab648"},
  {name:"高校の友達", h:"@hs_tomo", emoji:"📚", col:"#d9a441"}
 ];
 var FANS=[
  {name:"大翔ファン", h:"@hiroto_ouen", emoji:"👑", col:"#e5c158"},
  {name:"情報垢", h:"@scoop_watch", emoji:"👀", col:"#888888"},
  {name:"考察班", h:"@kousatsu_jp", emoji:"🔍", col:"#5aa2d6"}
 ];
 var mode="following";
 var pane=document.createElement("div"); pane.id="x-pane-mefol"; pane.style.display="none";
 var scroll=$("#x-scroll"); if(!scroll) return; scroll.appendChild(pane);
 function scandal(){ try{ return typeof state!=="undefined" && state.phase==="scandal"; }catch(e){ return false; } }
 function avaHTML(it){
  if(it.img) return '<img loading="lazy" decoding="async" src="'+it.img+'" width="44" height="44" alt="" style="border-radius:50%;object-fit:cover;flex:none">';
  return '<span class="ava-txt" style="background:'+it.col+';width:44px;height:44px;font-size:19px;flex:none;border-radius:50%;display:inline-flex;align-items:center;justify-content:center">'+it.emoji+'</span>';
 }
 function pillHTML(kind){
  if(kind==="back") return '<button data-v739fb="back" style="flex:none;background:#0f1419;color:#fff;border:none;border-radius:999px;padding:6px 13px;font-size:12.5px;font-weight:700;margin-top:2px;cursor:pointer;font-family:inherit">フォローバック</button>';
  return '<button data-v739fb="fol" style="flex:none;background:#fff;color:#0f1419;border:1px solid #cfd9de;border-radius:999px;padding:6px 13px;font-size:12.5px;font-weight:700;margin-top:2px;cursor:pointer;font-family:inherit">フォロー中</button>';
 }
 function rowEl(it, kind){
  var d=document.createElement("div");
  d.style.cssText="display:flex;gap:11px;align-items:flex-start;padding:12px 14px;border-bottom:1px solid #eff3f4";
  d.innerHTML=avaHTML(it)
   +'<span style="flex:1;min-width:0"><span style="display:flex;align-items:center;gap:4px"><b style="font-size:14.5px">'+it.name+'</b>'+(it.ver?VER:"")+'</span>'
   +'<span style="display:block;color:#536471;font-size:12.5px;margin-top:1px">'+it.h+'</span></span>'
   +pillHTML(kind);
  var fb=d.querySelector("[data-v739fb]");
  if(fb) fb.addEventListener("click",function(e){ e.stopPropagation();
   var on=fb.dataset.on==="1"; fb.dataset.on=on?"":"1";
   if(fb.dataset.v739fb==="back"){
    fb.textContent=on?"フォローバック":"フォロー中";
    fb.style.background=on?"#0f1419":"#fff"; fb.style.color=on?"#fff":"#0f1419"; fb.style.border=on?"none":"1px solid #cfd9de";
   } else {
    fb.textContent=on?"フォロー中":"フォローする";
    fb.style.background=on?"#fff":"#0f1419"; fb.style.color=on?"#0f1419":"#fff"; fb.style.border=on?"1px solid #cfd9de":"none";
   }
  });
  if(it.ver){ d.style.cursor="pointer"; d.addEventListener("click",function(){ openHis(); }); }
  return d;
 }
 function openHis(){
  var un=false; try{ un=(state.chapter||0)>=2 || scandal(); }catch(e){}
  pane.style.display="none";
  if(un && typeof window.__v735openHis==="function"){ window.__v735openHis(); }
  else { var mp=$("#x-pane-me"); if(mp) mp.style.display="block"; try{ show("hisig"); }catch(e){} }
 }
 function render(){
  pane.innerHTML='<div style="display:flex;align-items:center;gap:10px;padding:9px 12px;background:rgba(255,255,255,.92);position:sticky;top:0;z-index:5">'
   +'<button id="v739-back" style="background:none;border:none;font-size:19px;cursor:pointer;padding:2px 4px">‹</button>'
   +'<span><b style="font-size:16px">なお</b><span style="display:block;color:#536471;font-size:12px">@nao_0324</span></span></div>'
   +'<div style="display:flex;border-bottom:1px solid #eff3f4">'
   +'<button data-v739tab="following" style="flex:1;background:none;border:none;padding:11px 0;font-family:inherit;font-size:14px;cursor:pointer;'+(mode==="following"?"font-weight:900;border-bottom:3px solid #1d9bf0":"color:#536471")+'">フォロー中</button>'
   +'<button data-v739tab="followers" style="flex:1;background:none;border:none;padding:11px 0;font-family:inherit;font-size:14px;cursor:pointer;'+(mode==="followers"?"font-weight:900;border-bottom:3px solid #1d9bf0":"color:#536471")+'">フォロワー</button></div>'
   +'<div id="v739-list"></div>';
  var bk=$("#v739-back"); if(bk) bk.addEventListener("click", closeFol);
  $$("#x-pane-mefol [data-v739tab]").forEach(function(b){ b.addEventListener("click",function(){ mode=b.dataset.v739tab; render(); }); });
  var list=$("#v739-list"); if(!list) return;
  if(mode==="following"){
   list.appendChild(rowEl(HIRO,"fol"));
   FRIENDS.forEach(function(it){ list.appendChild(rowEl(it,"fol")); });
  } else {
   if(scandal()){
    var note=document.createElement("div");
    note.style.cssText="padding:12px 14px 2px;color:#536471;font-size:12.5px;font-weight:700";
    note.textContent="炎上後に増えたフォロワー";
    list.appendChild(note);
    FANS.forEach(function(it){ list.appendChild(rowEl(it,"back")); });
    var note2=document.createElement("div");
    note2.style.cssText="padding:12px 14px 2px;color:#536471;font-size:12.5px;font-weight:700";
    note2.textContent="前からのフォロワー";
    list.appendChild(note2);
   }
   FRIENDS.forEach(function(it){ list.appendChild(rowEl(it,"fol")); });
  }
 }
 function openFol(m){
  mode=m||"following";
  ["tl","trend","mention","me","search","subprof","hisprof","subfol","hisfollist"].forEach(function(k){ var p=$("#x-pane-"+k); if(p) p.style.display="none"; });
  var th=$("#x-thread"); if(th) th.style.display="none";
  render(); pane.style.display="block";
  var sc=$("#x-scroll"); if(sc) sc.scrollTop=0;
 }
 function closeFol(){
  pane.style.display="none";
  var mp=$("#x-pane-me"); if(mp) mp.style.display="block";
 }
 window.__v739openFol=openFol;
 function wire(){
  var prof=$("#x-pane-me"); if(!prof || prof.style.display==="none") return;
  $$("#x-pane-me .counts span").forEach(function(sp){
   if(sp.dataset.v739) return;
   var t=sp.textContent||"";
   var m=t.indexOf("フォロー中")>=0 ? "following" : (t.indexOf("フォロワー")>=0 ? "followers" : "");
   if(!m) return;
   sp.dataset.v739=m; sp.style.cursor="pointer";
   sp.addEventListener("click",function(){ openFol(m); });
  });
 }
 try{
  $$("[data-xtab]").forEach(function(b){ b.addEventListener("click",function(){ if(pane.style.display!=="none") pane.style.display="none"; }, true); });
  document.addEventListener("click",function(e){
   var b=e.target && e.target.closest ? e.target.closest("#x-nav button") : null;
   if(b && pane.style.display!=="none") pane.style.display="none";
  }, true);
  setInterval(wire, 1000);
 }catch(e){}
})();
</script>

<script>
