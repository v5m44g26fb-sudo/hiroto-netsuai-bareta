/* ===== v788: the X composer gains the real app's character ring.
   Real X shows a small circular progress ring beside the Post button
   that fills as you type, with the remaining count appearing near the
   limit and the ring turning red past 280. This layer adds exactly
   that to #x-compose's header row: an SVG ring plus a remaining-count
   label, updated on input and change-guarded (attributes and text are
   only written when they move). Visual only - the post flow, the
   photo-post section and every gate stay untouched. ===== */
(function(){
 if(window.__v788) return; window.__v788=1;
 var MAX=280, CIRC=2*Math.PI*9;
 function bind(){
  var post=document.querySelector("#xc-post"), ta=document.querySelector("#xc-text");
  if(!post||!ta||post.dataset.v788) return;
  post.dataset.v788="1";
  var wrap=document.createElement("span");
  wrap.id="v788-ring";
  wrap.style.cssText="display:inline-flex;align-items:center;gap:6px;margin-right:10px;vertical-align:middle";
  wrap.innerHTML='<span id="v788-num" style="font-size:12px;color:#f4212e;font-weight:700;min-width:24px;text-align:right"></span>'
   +'<svg width="22" height="22" viewBox="0 0 22 22"><circle cx="11" cy="11" r="9" fill="none" stroke="#e7e7ea" stroke-width="2.5"/>'
   +'<circle id="v788-arc" cx="11" cy="11" r="9" fill="none" stroke="#1d9bf0" stroke-width="2.5" stroke-linecap="round" transform="rotate(-90 11 11)" stroke-dasharray="'+CIRC.toFixed(1)+'" stroke-dashoffset="'+CIRC.toFixed(1)+'"/></svg>';
  post.parentNode.insertBefore(wrap, post);
  var arc=wrap.querySelector("#v788-arc"), num=wrap.querySelector("#v788-num");
  var lastOff=-1, lastNum="__", lastCol="";
  function upd(){
   var n=ta.value.length;
   var off=CIRC*(1-Math.min(1,n/MAX));
   if(Math.abs(off-lastOff)>0.01){ lastOff=off; arc.setAttribute("stroke-dashoffset", off.toFixed(1)); }
   var col=n>MAX?"#f4212e":(n>=MAX-20?"#ffad1f":"#1d9bf0");
   if(col!==lastCol){ lastCol=col; arc.setAttribute("stroke", col); }
   var t=n>=MAX-20?String(MAX-n):"";
   if(t!==lastNum){ lastNum=t; num.textContent=t; }
  }
  ta.addEventListener("input", upd);
  document.addEventListener("click", function(e){ if(e.target&&e.target.id==="x-compose-btn") setTimeout(upd,60); }, false);
  upd();
 }
 setInterval(bind, 700);
 bind();
})();
</script>


<script>
