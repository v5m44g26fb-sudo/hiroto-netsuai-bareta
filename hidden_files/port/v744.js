/* ===== v744: her main X profile @nao_0324 - Highlights tab (real-X style, curated from her existing posts) ===== */
(function(){
if(window.__v744) return; window.__v744 = true;
var $=function(s){return document.querySelector(s);};
var HL=[
 {tm:"9月20日", t:"整った〜〜 サウナのあとのカフェオレが優勝", m:["2","0","14"]},
 {tm:"9月12日", t:"釜山のカンジャンセウ、思い出してはため息。エビは吸うもの", m:["3","1","21"]},
 {tm:"1週間前", t:"エビ、優勝。それ以外に言うことない", m:["9","21","134"]}
];
function hlBox(){
 var box=document.getElementById("v744-highlights");
 if(box) return box;
 var posts=$("#x-me-posts"); if(!posts) return null;
 box=document.createElement("div"); box.id="v744-highlights"; box.style.display="none";
 var note=document.createElement("div");
 note.style.cssText="padding:12px 14px 2px;color:#536471;font-size:12.5px;line-height:1.6";
 note.textContent="なおさんがハイライトに選んだポスト";
 box.appendChild(note);
 if(typeof postEl==="function"){
  HL.forEach(function(H){ box.appendChild(postEl({n:"なお", h:"@nao_0324", tm:H.tm, t:H.t, m:H.m}, false)); });
 }
 var med=document.getElementById("v743-media");
 if(med && med.parentNode) med.after(box); else posts.after(box);
 return box;
}
function showHL(bar){
 var box=hlBox(); if(!box) return;
 bar.querySelectorAll("button").forEach(function(b){ b.classList.toggle("act", b.dataset.t==="highlights"); });
 var posts=$("#x-me-posts"); if(posts) posts.style.display="none";
 ["x-ptab-replies","x-ptab-likes","v740-replies","v743-media"].forEach(function(id){ var el=document.getElementById(id); if(el) el.style.display="none"; });
 var fl=document.getElementById("x-fl-btn"); if(fl) fl.style.display="none";
 box.style.display="block";
 var sc=$("#x-scroll"); if(sc) sc.scrollTop=0;
}
function hideHL(){
 var box=document.getElementById("v744-highlights"); if(box) box.style.display="none";
}
function resetToPosts(bar){
 hideHL();
 var posts=$("#x-me-posts"); if(posts) posts.style.display="";
 if(bar) bar.querySelectorAll("button").forEach(function(b){ b.classList.toggle("act", b.dataset.t==="posts"); });
 var fl=document.getElementById("x-fl-btn"); if(fl) fl.style.display="";
}
function inject(){
 var pane=$("#x-pane-me"); if(!pane) return;
 var bar=pane.querySelector(".x-ptabs"); if(!bar) return;
 if(!bar.dataset.v744wired){
  bar.dataset.v744wired="1";
  bar.addEventListener("click",function(e){
   var b=e.target && e.target.closest ? e.target.closest("button") : null; if(!b) return;
   if(b.dataset.t==="highlights") showHL(bar); else hideHL();
  }, true);
 }
 if(bar.querySelector('[data-v744tab="highlights"]')) { hlBox(); return; }
 var btn=document.createElement("button");
 btn.setAttribute("data-v744tab","highlights"); btn.setAttribute("data-t","highlights");
 btn.textContent="ハイライト";
 var likes=bar.querySelector('[data-t="likes"]');
 if(likes) bar.insertBefore(btn, likes); else bar.appendChild(btn);
 hlBox();
}
function wire(){
 var pane=$("#x-pane-me"); if(!pane) return;
 if(pane.style.display==="none"){
  var box=document.getElementById("v744-highlights");
  if(box && box.style.display!=="none"){ var bar=pane.querySelector(".x-ptabs"); resetToPosts(bar); }
  return;
 }
 inject();
}
setInterval(wire, 800);
window.__v744inject=inject;
})();
</script>

<script>
