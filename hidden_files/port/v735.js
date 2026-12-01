/* ===== v735: his X profile @193hiroto ===== */
(function(){
 if(window.__v735) return; window.__v735 = true;
 var $=function(s){return document.querySelector(s);};
 var $$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s));};
 function toast_(h){ if(typeof toast==="function") toast(h); }
 function locked(){ try{ return typeof state!=="undefined" && state.phase==="prologue" && (state.chapter||0)<2; }catch(e){ return false; } }
 var VER='<svg width="17" height="17" viewBox="0 0 24 24" fill="#1d9bf0" style="flex:none;vertical-align:-3px"><path d="M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.9-.81-3.91s-2.52-1.27-3.91-.81c-.66-1.31-1.91-2.19-3.34-2.19s-2.67.88-3.33 2.19c-1.4-.46-2.91-.2-3.92.81s-1.26 2.52-.8 3.91C1.88 9.33 1 10.57 1 12s.88 2.67 2.19 3.34c-.46 1.39-.21 2.9.8 3.91s2.52 1.26 3.91.81c.67 1.31 1.91 2.19 3.34 2.19s2.68-.88 3.34-2.19c1.39.45 2.9.2 3.91-.81s1.27-2.52.81-3.91c1.31-.67 2.19-1.91 2.19-3.34zm-11.71 4.2L6.8 12.46l1.41-1.42 2.26 2.26 4.8-5.23 1.47 1.36-6.2 6.77z"/></svg>';
 var POSTS=[
  {n:"井汲大翔", h:"@193hiroto", tm:"2日前", t:"レッスン終わり。今日もありがとう", m:["212","1,034","8,442"], imp:"96"},
  {n:"井汲大翔", h:"@193hiroto", tm:"5日前", t:"次のファンミ、楽しみにしててね", m:["386","2,471","15,903"], imp:"141"}
 ];
 var REPLIES=[
  {to:"@hiroto_ouen", t:"ありがとう…！ その言葉でがんばれる", tm:"1日前", m:["48","312","2,940"], imp:"21"},
  {to:"@fanmi_ikitai", t:"ほんと？ じゃあ会場で待ってるね", tm:"2日前", m:["73","508","4,117"], imp:"29"},
  {to:"@oshikatsu_nikki", t:"見てくれてありがとう。次はもっと上手く踊れるようにする", tm:"4日前", m:["39","246","2,208"], imp:"17"},
  {to:"@hiro_suki_", t:"ありがとう、うれしい…！ 風邪ひかないでね", tm:"6日前", m:["57","391","3,305"], imp:"24"}
 ];
 var PIN={n:"井汲大翔", h:"@193hiroto", tm:"2週間前", t:"ファンミーティング追加公演が決定しました！ いつも応援ありがとうございます。詳細は順次お知らせします", m:["1,204","8,540","32,108"], imp:"210"};
 var MEDIA=[
  {f:"ig-gen-stage.jpg", t:"ステージ", m:["312","2,408","18,540"], imp:"132"},
  {f:"ig-gen-rehearsal.jpg", t:"リハーサル", m:["198","1,502","11,208"], imp:"88"},
  {f:"ig-gen-studio.jpg", t:"スタジオ", m:["164","1,187","9,764"], imp:"74"},
  {f:"ig-gen-backstage.jpg", t:"楽屋", m:["231","1,764","13,502"], imp:"97"},
  {f:"stage.jpg", t:"ステージ", m:["402","3,318","24,907"], imp:"168"},
  {f:"studio.jpg", t:"レコーディング", m:["276","2,045","16,330"], imp:"121"}
 ];
 var curTab="posts", following=false; try{ following=localStorage.getItem("hiroto_xfol193")==="1"; }catch(e){}
 var pane=document.createElement("div"); pane.id="x-pane-hisprof"; pane.style.display="none";
 var scroll=$("#x-scroll"); if(scroll) scroll.appendChild(pane);
 /* photo viewer (real-X style, his identity) */
 var vx=$("#v-x"), ov=null;
 if(vx){
  ov=document.createElement("div"); ov.id="v735-xphoto";
  ov.style.cssText="position:absolute;inset:0;background:#000;z-index:240;display:none;flex-direction:column";
  ov.innerHTML='<div style="display:flex;align-items:center;padding:10px 12px">'
   +'<button id="v735-xclose" style="background:rgba(255,255,255,.12);border:none;color:#fff;width:34px;height:34px;border-radius:50%;font-size:16px;cursor:pointer">✕</button>'
   +'<span style="margin-left:12px;color:#fff;font-weight:800;font-size:14.5px">写真</span></div>'
   +'<div style="flex:1;display:flex;align-items:center;justify-content:center;min-height:0"><img loading="lazy" decoding="async" id="v735-ximg" alt="" style="max-width:100%;max-height:100%;object-fit:contain;display:block"></div>'
   +'<div style="padding:12px 16px 20px;color:#fff"><div style="display:flex;align-items:center;gap:8px"><img loading="lazy" decoding="async" src="assets/ig-avatar.jpg" width="34" height="34" alt="" style="border-radius:50%;object-fit:cover"><span><b style="font-size:14px">井汲大翔</b> '+VER+'<span id="v735-xmeta" style="display:block;color:#71767b;font-size:12px"></span></span></div>'
   +'<div id="v735-xcap" style="font-size:14.5px;line-height:1.65;margin-top:9px"></div>'
   +'<div id="v735-xmetrics" style="display:flex;gap:26px;color:#71767b;font-size:12.5px;margin-top:11px"></div></div>';
  vx.appendChild(ov);
  ov.querySelector("#v735-xclose").addEventListener("click",function(){ ov.style.display="none"; });
  ov.addEventListener("click",function(e){ if(e.target===ov) ov.style.display="none"; });
 }
 function ic(p){ return '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" style="vertical-align:-3px;margin-right:4px"><path d="'+p+'"/></svg>'; }
 function openPhoto(M){
  if(!ov) return;
  $("#v735-ximg").src="assets/"+M.f;
  $("#v735-xmeta").textContent="@193hiroto ・ 写真";
  $("#v735-xcap").textContent=M.t;
  $("#v735-xmetrics").innerHTML='<span>'+ic("M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z")+"<b>"+M.m[0]+"</b></span>"
   +'<span>'+ic("M17 1.5 21 5.5l-4 4M3 12.5V11a3 3 0 0 1 3-3h15M7 22.5l-4-4 4-4M21 11.5V13a3 3 0 0 1-3 3H3")+"<b>"+M.m[1]+"</b></span>"
   +'<span>'+ic("M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z")+"<b>"+M.m[2]+"</b></span>"
   +'<span><svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" style="vertical-align:-3px;margin-right:4px"><rect x="3.5" y="11" width="3.4" height="9" rx="1"/><rect x="10.3" y="4" width="3.4" height="16" rx="1"/><rect x="17.1" y="8" width="3.4" height="12" rx="1"/></svg><b>'+M.imp+'万</b></span>';
  ov.style.display="flex";
 }
 function folBtnCss(){ return following
  ? "background:#fff;color:#0f1419;border:1.5px solid #cfd9de;border-radius:999px;padding:7px 16px;font-family:inherit;font-size:13.5px;font-weight:800;cursor:pointer"
  : "background:#0f1419;color:#fff;border:1.5px solid #0f1419;border-radius:999px;padding:7px 16px;font-family:inherit;font-size:13.5px;font-weight:800;cursor:pointer"; }
 function renderProf(){
  var head='<div style="display:flex;align-items:center;gap:10px;padding:9px 12px;background:rgba(255,255,255,.92);position:sticky;top:0;z-index:5">'
   +'<button id="v735-back" style="background:none;border:none;font-size:19px;cursor:pointer;padding:2px 4px">‹</button>'
   +'<span style="min-width:0"><span style="display:flex;align-items:center;gap:5px"><b style="font-size:16px">井汲大翔</b>'+VER+'</span>'
   +'<span style="display:block;color:#536471;font-size:12px">'+(1+POSTS.length+REPLIES.length+MEDIA.length)+' 件のポスト</span></span></div>'
   +'<div style="height:104px;background:url(assets/ig-gen-stage.jpg) center 45%/cover"></div>'
   +'<div style="padding:0 14px"><div style="display:flex;align-items:flex-end;justify-content:space-between"><img loading="lazy" decoding="async" src="assets/ig-avatar.jpg" width="66" height="66" alt="" style="border-radius:50%;object-fit:cover;margin-top:-30px;border:3px solid #fff">'
   +'<button id="v735-follow" style="'+folBtnCss()+'">'+(following?"フォロー中":"フォローする")+'</button></div>'
   +'<div style="display:flex;align-items:center;gap:5px;margin-top:3px"><span style="font-size:18px;font-weight:900">井汲大翔</span>'+VER+'</div>'
   +'<div style="color:#536471;font-size:13px">@193hiroto</div>'
   +'<div style="font-size:13.5px;margin-top:6px;line-height:1.6">井汲大翔　Hiroto<br>contact📮: 193hiroto23@gmail.com<br>한국어 中文🙆</div>'
   +'<div style="color:#536471;font-size:12.5px;margin-top:6px">2020年1月からXを利用しています</div>'
   +'<div style="margin-top:8px;display:flex;gap:18px;font-size:13px"><span><b>128</b> <span style="color:#536471">フォロー中</span></span><span><b id="v735-fol">18.4万</b> <span style="color:#536471">フォロワー</span></span></div></div>'
   +'<div style="display:flex;margin-top:12px;border-bottom:1px solid #eff3f4">'
   +'<button data-v735tab="posts" style="flex:1;background:none;border:none;padding:11px 0;font-family:inherit;font-size:14px;cursor:pointer;'+(curTab==="posts"?"font-weight:900;border-bottom:3px solid #1d9bf0":"color:#536471")+'">ポスト</button>'
   +'<button data-v735tab="replies" style="flex:1;background:none;border:none;padding:11px 0;font-family:inherit;font-size:14px;cursor:pointer;'+(curTab==="replies"?"font-weight:900;border-bottom:3px solid #1d9bf0":"color:#536471")+'">返信</button>'
   +'<button data-v735tab="highlights" style="flex:1;background:none;border:none;padding:11px 0;font-family:inherit;font-size:14px;cursor:pointer;'+(curTab==="highlights"?"font-weight:900;border-bottom:3px solid #1d9bf0":"color:#536471")+'">ハイライト</button>'
   +'<button data-v735tab="media" style="flex:1;background:none;border:none;padding:11px 0;font-family:inherit;font-size:14px;cursor:pointer;'+(curTab==="media"?"font-weight:900;border-bottom:3px solid #1d9bf0":"color:#536471")+'">メディア</button></div>';
  var body = curTab==="media"
   ? '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:2px;padding:2px">'+MEDIA.map(function(M,i){ return '<img loading="lazy" decoding="async" src="assets/'+M.f+'" alt="" data-v735med="'+i+'" style="width:100%;aspect-ratio:1;object-fit:cover;cursor:pointer">'; }).join("")+'</div>'
   : curTab==="replies" ? '<div id="v736-replies"></div>' : curTab==="highlights" ? '<div id="v746-highlights"></div>' : '<div id="v735-posts"></div>';
  pane.innerHTML=head+body;
  var bk=$("#v735-back"); if(bk) bk.addEventListener("click", closeProf);
  var fb=$("#v735-follow"); if(fb) fb.addEventListener("click",function(){ try{ var _ls=localStorage.getItem("hiroto_xfol193"); if(_ls!==null) following=(_ls==="1"); }catch(e){} following=!following; try{ localStorage.setItem("hiroto_xfol193", following?"1":"0"); }catch(e){} fb.textContent=following?"フォロー中":"フォローする"; fb.style.cssText=folBtnCss(); toast_(following?"<b>井汲大翔</b> さんをフォローしました":"フォローをやめたよ"); });
  $$("#x-pane-hisprof [data-v735tab]").forEach(function(b){ b.addEventListener("click",function(){ curTab=b.dataset.v735tab; renderProf(); }); });
  if(curTab==="posts"){
   var box=$("#v735-posts");
   if(box && typeof postEl==="function"){
    var pinWrap=document.createElement("div"); pinWrap.id="v735-pin";
    var pinLab=document.createElement("div");
    pinLab.style.cssText="display:flex;align-items:center;gap:6px;padding:10px 14px 0 44px;color:#536471;font-size:12.5px;font-weight:700";
    pinLab.innerHTML='<svg width="13" height="13" viewBox="0 0 24 24" fill="#536471"><path d="M16 3a1 1 0 0 1 1 1v5.2l2.3 3.4a1 1 0 0 1-.83 1.55H13v6.35l-2 2-2-2v-6.35H5.53A1 1 0 0 1 4.7 12.6L7 9.2V4a1 1 0 0 1 1-1h8z"/></svg>固定されたポスト';
    pinWrap.appendChild(pinLab);
    pinWrap.appendChild(postEl(PIN, true));
    box.appendChild(pinWrap);
    POSTS.forEach(function(P){ box.appendChild(postEl(P, true)); });
    MEDIA.forEach(function(M){ var el2=postEl({n:"井汲大翔", h:"@193hiroto", tm:"", t:M.t, m:M.m, imp:M.imp}, true); var sp2=el2.children[1]; var mt2=sp2?sp2.querySelector(".mt"):null; var im2=document.createElement("img"); im2.loading="lazy"; im2.decoding="async"; im2.src="assets/"+M.f; im2.alt=""; im2.style.cssText="width:100%;border-radius:12px;margin-top:8px;display:block"; if(sp2&&mt2) sp2.insertBefore(im2,mt2); else if(sp2) sp2.appendChild(im2); box.appendChild(el2); });
   }
  }
  if(curTab==="replies"){
   var rbox=$("#v736-replies");
   if(rbox && typeof postEl==="function"){
    REPLIES.forEach(function(R){
     var wrap=document.createElement("div");
     var ctx=document.createElement("div");
     ctx.style.cssText="padding:10px 14px 0;color:#536471;font-size:12.5px";
     ctx.textContent="返信先: "+R.to+" さん";
     wrap.appendChild(ctx);
     wrap.appendChild(postEl({n:"井汲大翔", h:"@193hiroto", tm:R.tm, t:R.to+" "+R.t, m:R.m, imp:R.imp}, true));
     rbox.appendChild(wrap);
    });
   }
  }
  if(curTab==="highlights"){
   var hbox=$("#v746-highlights");
   if(hbox && typeof postEl==="function"){
    [PIN, POSTS[1], POSTS[0]].forEach(function(P){ if(P) hbox.appendChild(postEl(P, true)); });
   }
  }
  if(curTab==="media"){
   $$("#x-pane-hisprof [data-v735med]").forEach(function(im){ im.addEventListener("click",function(){ openPhoto(MEDIA[Number(im.dataset.v735med)||0]); }); });
  }
 }
 function openProf(){
  ["tl","trend","mention","me","search","subprof"].forEach(function(k){ var p=$("#x-pane-"+k); if(p) p.style.display="none"; });
  var th=$("#x-thread"); if(th) th.style.display="none";
  $$("[data-xtab]").forEach(function(x){ x.classList.remove("act"); });
  renderProf(); pane.style.display="block";
  var sc=$("#x-scroll"); if(sc) sc.scrollTop=0;
 }
 function closeProf(){
  pane.style.display="none";
  var sp=$("#x-pane-search"); if(sp) sp.style.display="block";
  var sc=$("#x-scroll"); if(sc) sc.scrollTop=0;
 }
 window.__v735openHis=openProf;
 try{
  var res=$("#x-search-results");
  if(res) res.addEventListener("click",function(e){
   var c=e.target && e.target.closest ? e.target.closest("#v724-hiscard") : null;
   if(!c) return;
   if(locked()) return;
   e.stopPropagation(); e.preventDefault(); openProf();
  }, true);
  $$("[data-xtab]").forEach(function(b){ b.addEventListener("click",function(){ if(pane.style.display!=="none") pane.style.display="none"; if(ov) ov.style.display="none"; }, true); });
 }catch(e){}
})();
</script>

<script>
