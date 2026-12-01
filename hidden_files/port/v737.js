/* ===== v737: his X profile @193hiroto - following/followers lists ===== */
(function(){
 if(window.__v737) return; window.__v737 = true;
 var $=function(s){return document.querySelector(s);};
 var $$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s));};
 var VER='<svg width="15" height="15" viewBox="0 0 24 24" fill="#1d9bf0" style="flex:none"><path d="M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.9-.81-3.91s-2.52-1.27-3.91-.81c-.66-1.31-1.91-2.19-3.34-2.19s-2.67.88-3.33 2.19c-1.4-.46-2.91-.2-3.92.81s-1.26 2.52-.8 3.91C1.88 9.33 1 10.57 1 12s.88 2.67 2.19 3.34c-.46 1.39-.21 2.9.8 3.91s2.52 1.26 3.91.81c.67 1.31 1.91 2.19 3.34 2.19s2.68-.88 3.34-2.19c1.39.45 2.9.2 3.91-.81s1.27-2.52.81-3.91c1.31-.67 2.19-1.91 2.19-3.34zm-11.71 4.2L6.8 12.46l1.41-1.42 2.26 2.26 4.8-5.23 1.47 1.36-6.2 6.77z"/></svg>';
 var FOLLOWING=[
  {name:"井汲大翔スタッフ", h:"@193hiroto_staff", bio:"井汲大翔に関するお知らせ用アカウント", ver:true},
  {name:"ファンミーティング公式", h:"@193_fanmi_info", bio:"ファンミーティングの開催情報", ver:false},
  {name:"振付チーム", h:"@choreo_jp", bio:"振付・レッスン", ver:false},
  {name:"レコーディングスタジオ", h:"@studio_rec_jp", bio:"レコーディング", ver:false},
  {name:"衣装スタイリスト", h:"@stylist_wear", bio:"衣装・スタイリング", ver:false},
  {name:"公式グッズ", h:"@193_goods", bio:"オフィシャルグッズ情報", ver:false}
 ];
 var FOLLOWERS=[
  {name:"hiroto_ouen", h:"@hiroto_ouen", bio:"大翔くん応援中", ver:false},
  {name:"fanmi_ikitai", h:"@fanmi_ikitai", bio:"ファンミ絶対行く", ver:false},
  {name:"oshikatsu_nikki", h:"@oshikatsu_nikki", bio:"推し活日記", ver:false},
  {name:"hiro_suki_", h:"@hiro_suki_", bio:"大翔がすき", ver:false},
  {name:"wish_hiroto", h:"@wish_hiroto", bio:"応援してます", ver:false},
  {name:"hiroto_haishin", h:"@hiroto_haishin", bio:"配信まとめ", ver:false}
 ];
 var mode="following";
 var pane=document.createElement("div"); pane.id="x-pane-hisfollist"; pane.style.display="none";
 var scroll=$("#x-scroll"); if(scroll) scroll.appendChild(pane);
 function rowEl(item, kind){
  var d=document.createElement("div");
  d.style.cssText="display:flex;gap:11px;align-items:flex-start;padding:12px 14px;border-bottom:1px solid #eff3f4";
  var right="";
  if(kind==="following") right='<span style="flex:none;border:1px solid #cfd9de;color:#0f1419;border-radius:999px;padding:5px 13px;font-size:12.5px;font-weight:700;margin-top:2px">フォロー中</span>';
  else right='<button data-v737fb="1" style="flex:none;background:#0f1419;color:#fff;border:none;border-radius:999px;padding:6px 13px;font-size:12.5px;font-weight:700;margin-top:2px;cursor:pointer;font-family:inherit">フォローする</button>';
  d.innerHTML='<img loading="lazy" decoding="async" src="assets/default-avatar.svg" width="44" height="44" alt="" style="border-radius:50%;object-fit:cover;flex:none">'
   +'<span style="flex:1;min-width:0"><span style="display:flex;align-items:center;gap:4px"><b style="font-size:14.5px">'+item.name+'</b>'+(item.ver?VER:"")+'</span>'
   +'<span style="display:block;color:#536471;font-size:12.5px;margin-top:1px">'+item.h+'</span>'
   +'<span style="display:block;font-size:13px;margin-top:2px;line-height:1.5">'+item.bio+'</span></span>'+right;
  var fb=d.querySelector("[data-v737fb]");
  if(fb) fb.addEventListener("click",function(e){ e.stopPropagation();
   var on=fb.dataset.on==="1"; fb.dataset.on=on?"":"1";
   fb.textContent=on?"フォローする":"フォロー中";
   fb.style.background=on?"#0f1419":"#fff"; fb.style.color=on?"#fff":"#0f1419"; fb.style.border=on?"none":"1px solid #cfd9de";
  });
  return d;
 }
 function render(){
  var head='<div style="display:flex;align-items:center;gap:10px;padding:9px 12px;background:rgba(255,255,255,.92);position:sticky;top:0;z-index:5">'
   +'<button id="v737-back" style="background:none;border:none;font-size:19px;cursor:pointer;padding:2px 4px">‹</button>'
   +'<span style="min-width:0"><span style="display:flex;align-items:center;gap:5px"><b style="font-size:16px">井汲大翔</b>'+VER+'</span><span style="display:block;color:#536471;font-size:12px">@193hiroto</span></span></div>'
   +'<div style="display:flex;border-bottom:1px solid #eff3f4">'
   +'<button data-v737tab="following" style="flex:1;background:none;border:none;padding:11px 0;font-family:inherit;font-size:14px;cursor:pointer;'+(mode==="following"?"font-weight:900;border-bottom:3px solid #1d9bf0":"color:#536471")+'">フォロー中</button>'
   +'<button data-v737tab="followers" style="flex:1;background:none;border:none;padding:11px 0;font-family:inherit;font-size:14px;cursor:pointer;'+(mode==="followers"?"font-weight:900;border-bottom:3px solid #1d9bf0":"color:#536471")+'">フォロワー</button></div>'
   +'<div id="v737-list"></div>';
  pane.innerHTML=head;
  var bk=$("#v737-back"); if(bk) bk.addEventListener("click", closeList);
  $$("#x-pane-hisfollist [data-v737tab]").forEach(function(b){ b.addEventListener("click",function(){ mode=b.dataset.v737tab; render(); }); });
  var list=$("#v737-list"); if(!list) return;
  var note=document.createElement("div"); note.style.cssText="padding:9px 14px;color:#536471;font-size:12.5px;border-bottom:1px solid #eff3f4"; note.textContent=(mode==="followers"?"フォロワー 18.4万人":"フォロー中 128人")+" · 一部を表示しています"; list.appendChild(note);
  (mode==="following"?FOLLOWING:FOLLOWERS).forEach(function(it){ list.appendChild(rowEl(it, mode)); });
 }
 function openList(m){
  mode=m||"following";
  ["tl","trend","mention","me","search","subprof","hisprof"].forEach(function(k){ var p=$("#x-pane-"+k); if(p) p.style.display="none"; });
  var th=$("#x-thread"); if(th) th.style.display="none";
  render(); pane.style.display="block";
  var sc=$("#x-scroll"); if(sc) sc.scrollTop=0;
 }
 function closeList(){
  pane.style.display="none";
  if(typeof window.__v735openHis==="function") window.__v735openHis();
  else { var hp=$("#x-pane-hisprof"); if(hp) hp.style.display="block"; }
 }
 window.__v737openList=openList;
 function wire(){
  var prof=$("#x-pane-hisprof"); if(!prof || prof.style.display==="none") return;
  $$("#x-pane-hisprof span").forEach(function(sp){
   if(sp.dataset.v737) return;
   if(!sp.querySelector || !sp.querySelector("b")) return;
   var t=(sp.textContent||"");
   var m = t.indexOf("フォロー中")>=0 ? "following" : (t.indexOf("フォロワー")>=0 ? "followers" : "");
   if(!m) return;
   sp.dataset.v737=m; sp.style.cursor="pointer";
   sp.addEventListener("click",function(){ openList(m); });
  });
 }
 try{
  $$("[data-xtab]").forEach(function(b){ b.addEventListener("click",function(){ if(pane.style.display!=="none") pane.style.display="none"; }, true); });
  setInterval(wire, 1000);
 }catch(e){}
})();
</script>


<script>
