/* ===== v743: her main X profile @nao_0324 - Media tab (real-X style photo grid + viewer) ===== */
(function(){
if(window.__v743) return; window.__v743 = true;
var $=function(s){return document.querySelector(s);};
var MEDIA=[
 {f:"cafe-latte.jpg", t:"行きつけのカフェ、今日のラテアートもかわいかった", tm:"3日前", m:["6","14","92"], imp:"0.3"},
 {f:"nao-seafood.jpg", t:"エビ、優勝。それ以外に言うことない", tm:"1週間前", m:["9","21","134"], imp:"0.4"},
 {f:"nao-korean.jpg", t:"釜山。またすぐ行きたい", tm:"2週間前", m:["12","30","187"], imp:"0.5"},
 {f:"nao-hotel.jpg", t:"ホテルステイ、満喫した", tm:"2週間前", m:["15","42","263"], imp:"0.7"},
 {f:"nao-street.jpg", t:"夜の散歩、風が気持ちよかった日", tm:"3週間前", m:["5","11","78"], imp:"0.2"},
 {f:"nao-disney.jpg", t:"夢の国、また行きたい", tm:"1か月前", m:["8","19","121"], imp:"0.3"}
];
var ov=null;
function ic(p){ return '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" style="vertical-align:-3px;margin-right:4px"><path d="'+p+'"/></svg>'; }
function buildViewer(){
 var vx=$("#v-x"); if(!vx || ov) return;
 ov=document.createElement("div"); ov.id="v743-xphoto";
 ov.style.cssText="position:absolute;inset:0;background:#000;z-index:245;display:none;flex-direction:column";
 ov.innerHTML='<div style="display:flex;align-items:center;padding:10px 12px">'
  +'<button id="v743-xclose" style="background:rgba(255,255,255,.12);border:none;color:#fff;width:34px;height:34px;border-radius:50%;font-size:16px;cursor:pointer">✕</button>'
  +'<span style="margin-left:12px;color:#fff;font-weight:800;font-size:14.5px">写真</span></div>'
  +'<div style="flex:1;display:flex;align-items:center;justify-content:center;min-height:0"><img loading="lazy" decoding="async" id="v743-ximg" alt="" style="max-width:100%;max-height:100%;object-fit:contain;display:block"></div>'
  +'<div style="padding:12px 16px 20px;color:#fff"><div style="display:flex;align-items:center;gap:8px"><img loading="lazy" decoding="async" src="assets/nao-avatar4.jpg" width="34" height="34" alt="" style="border-radius:50%;object-fit:cover"><span><b style="font-size:14px">なお</b><span id="v743-xmeta" style="display:block;color:#71767b;font-size:12px"></span></span></div>'
  +'<div id="v743-xcap" style="font-size:14.5px;line-height:1.65;margin-top:9px"></div>'
  +'<div id="v743-xmetrics" style="display:flex;gap:26px;color:#71767b;font-size:12.5px;margin-top:11px"></div></div>';
 vx.appendChild(ov);
 ov.querySelector("#v743-xclose").addEventListener("click",function(){ ov.style.display="none"; });
 ov.addEventListener("click",function(e){ if(e.target===ov) ov.style.display="none"; });
}
function openPhoto(M){
 buildViewer(); if(!ov) return;
 $("#v743-ximg").src="assets/"+M.f;
 $("#v743-xmeta").textContent="@nao_0324 ・ "+M.tm;
 $("#v743-xcap").textContent=M.t;
 $("#v743-xmetrics").innerHTML='<span>'+ic("M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z")+"<b>"+M.m[0]+"</b></span>"
  +'<span>'+ic("M17 1.5 21 5.5l-4 4M3 12.5V11a3 3 0 0 1 3-3h15M7 22.5l-4-4 4-4M21 11.5V13a3 3 0 0 1-3 3H3")+"<b>"+M.m[1]+"</b></span>"
  +'<span>'+ic("M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z")+"<b>"+M.m[2]+"</b></span>"
  +'<span><svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" style="vertical-align:-3px;margin-right:4px"><rect x="3.5" y="11" width="3.4" height="9" rx="1"/><rect x="10.3" y="4" width="3.4" height="16" rx="1"/><rect x="17.1" y="8" width="3.4" height="12" rx="1"/></svg><b>'+M.imp+'万</b></span>';
 ov.style.display="flex";
}
function mediaBox(){
 var box=document.getElementById("v743-media");
 if(box) return box;
 var posts=$("#x-me-posts"); if(!posts) return null;
 box=document.createElement("div"); box.id="v743-media"; box.style.display="none";
 box.innerHTML='<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:2px;padding:2px">'
  +MEDIA.map(function(M,i){ return '<img loading="lazy" decoding="async" src="assets/'+M.f+'" alt="" data-v743med="'+i+'" style="width:100%;aspect-ratio:1;object-fit:cover;cursor:pointer">'; }).join("")+'</div>';
 posts.after(box);
 box.querySelectorAll("[data-v743med]").forEach(function(im){ im.addEventListener("click",function(){ openPhoto(MEDIA[Number(im.dataset.v743med)||0]); }); });
 return box;
}
function showMedia(bar){
 var box=mediaBox(); if(!box) return;
 bar.querySelectorAll("button").forEach(function(b){ b.classList.toggle("act", b.dataset.t==="media"); });
 var posts=$("#x-me-posts"); if(posts) posts.style.display="none";
 ["x-ptab-replies","x-ptab-likes","v740-replies"].forEach(function(id){ var el=document.getElementById(id); if(el) el.style.display="none"; });
 var fl=document.getElementById("x-fl-btn"); if(fl) fl.style.display="none";
 box.style.display="block";
 var sc=$("#x-scroll"); if(sc) sc.scrollTop=0;
}
function hideMedia(){
 var box=document.getElementById("v743-media"); if(box) box.style.display="none";
}
function resetToPosts(bar){
 hideMedia();
 var posts=$("#x-me-posts"); if(posts) posts.style.display="";
 if(bar) bar.querySelectorAll("button").forEach(function(b){ b.classList.toggle("act", b.dataset.t==="posts"); });
 var fl=document.getElementById("x-fl-btn"); if(fl) fl.style.display="";
}
function inject(){
 var pane=$("#x-pane-me"); if(!pane) return;
 var bar=pane.querySelector(".x-ptabs"); if(!bar) return;
 if(!bar.dataset.v743wired){
  bar.dataset.v743wired="1";
  bar.addEventListener("click",function(e){
   var b=e.target && e.target.closest ? e.target.closest("button") : null; if(!b) return;
   if(b.dataset.t==="media") showMedia(bar); else hideMedia();
  }, true);
 }
 if(bar.querySelector('[data-v743tab="media"]')) { mediaBox(); return; }
 var btn=document.createElement("button");
 btn.setAttribute("data-v743tab","media"); btn.setAttribute("data-t","media");
 btn.textContent="メディア";
 var likes=bar.querySelector('[data-t="likes"]');
 if(likes) bar.insertBefore(btn, likes); else bar.appendChild(btn);
 mediaBox();
}
function wire(){
 var pane=$("#x-pane-me"); if(!pane) return;
 if(pane.style.display==="none"){
  var box=document.getElementById("v743-media");
  if(box && box.style.display!=="none"){ var bar=pane.querySelector(".x-ptabs"); resetToPosts(bar); }
  return;
 }
 inject();
}
setInterval(wire, 800);
window.__v743inject=inject;
})();
</script>


<script>
