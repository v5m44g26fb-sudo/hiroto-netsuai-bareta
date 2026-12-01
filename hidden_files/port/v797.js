/* ===== v797: X compose button gains the real app's scroll behaviour.
   In the real X, the floating compose button slides away while you
   scroll down through a feed and comes back the moment you scroll
   up (or return near the top), so it never sits on top of the post
   you are reading. Here it was pinned in place at all times. This
   layer watches #x-scroll: past 120px and still moving down, the
   button translates down and fades out (inert while hidden); any
   upward move, or coming back near the top, restores it. Only the
   button's transform/opacity are touched - its position, z-index,
   the thread view's own hiding (v768) and the compose flow itself
   are untouched. ===== */
(function(){
 if(window.__v797) return; window.__v797=1;
 var btn=document.querySelector("#x-compose-btn"); var sc=document.querySelector("#x-scroll");
 if(!btn||!sc) return;
 var css=document.createElement("style");
 css.textContent="#x-compose-btn{transition:transform .22s ease,opacity .22s ease}#x-compose-btn.v797-hide{transform:translateY(92px);opacity:0;pointer-events:none}";
 document.head.appendChild(css);
 var last=sc.scrollTop||0, hidden=false;
 function setHidden(h){ if(h!==hidden){ hidden=h; btn.classList.toggle("v797-hide", h); } }
 sc.addEventListener("scroll",function(){
  var t=sc.scrollTop||0;
  if(t<60) setHidden(false);
  else if(t>120 && t-last>6) setHidden(true);
  else if(last-t>4) setHidden(false);
  last=t;
 },{passive:true});
})();
</script>

<style>
input,textarea,select{font-size:16px!important}
</style>
<script>
