/* ===== v794: X home gains the real app's pull-to-refresh.
   On the real X, dragging the home timeline down past the top spins
   a small loader that follows the finger, and releasing past the
   threshold refreshes the feed. This layer adds exactly that feel to
   the home pane only: the gesture engages solely when #x-scroll is
   already at the very top and the home pane is the visible one, the
   loader pill tracks the pull (capped), and releasing beyond the
   threshold keeps it spinning briefly before it retracts. No posts
   are added, removed or reordered - the feed itself, its order and
   every other pane are untouched, and normal scrolling is never
   intercepted once the list has moved off the top. ===== */
(function(){
 if(window.__v794) return; window.__v794=1;
 var view=document.querySelector("#v-x"); var sc=document.querySelector("#x-scroll");
 if(!view||!sc) return;
 var css=document.createElement("style");
 css.textContent=
  "#v794-ptr{position:absolute;top:100px;left:50%;width:34px;height:34px;margin-left:-17px;border-radius:50%;background:#fff;box-shadow:0 2px 10px rgba(0,0,0,.22);display:flex;align-items:center;justify-content:center;z-index:64;opacity:0;pointer-events:none;transform:translateY(-56px)}"+
  "#v794-ptr svg{display:block}"+
  "#v794-ptr.spin svg{animation:v794-rot .7s linear infinite}"+
  "@keyframes v794-rot{to{transform:rotate(360deg)}}";
 document.head.appendChild(css);
 var pill=document.createElement("div"); pill.id="v794-ptr";
 pill.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1d9bf0" stroke-width="2.6" stroke-linecap="round"><path d="M20 12a8 8 0 1 1-2.34-5.66"/></svg>';
 view.appendChild(pill);
 var sy=0, pull=0, active=false, busy=false;
 function homeVisible(){ var tl=document.querySelector("#x-pane-tl"); return tl && tl.style.display!=="none"; }
 function setPill(ty, op){ pill.style.transform="translateY("+ty+"px)"; pill.style.opacity=op; }
 sc.addEventListener("touchstart",function(e){
  if(busy||e.touches.length!==1||sc.scrollTop>0||!homeVisible()){ active=false; return; }
  sy=e.touches[0].clientY; pull=0; active=true;
 },{passive:true});
 sc.addEventListener("touchmove",function(e){
  if(!active||busy) return;
  var dy=e.touches[0].clientY-sy;
  if(dy<=0){ pull=0; setPill(-56,0); return; }
  if(sc.scrollTop>0){ active=false; setPill(-56,0); return; }
  e.preventDefault();
  pull=Math.min(dy*0.55, 64);
  setPill(-56+pull, Math.min(1, pull/40));
  pill.querySelector("svg").style.transform="rotate("+(pull*5)+"deg)";
 },{passive:false});
 function end(){
  if(!active) return; active=false;
  if(pull>=44){
   busy=true; pill.classList.add("spin"); setPill(6,1);
   setTimeout(function(){ pill.classList.remove("spin"); setPill(-56,0); busy=false; },750);
  } else setPill(-56,0);
  pull=0;
 }
 sc.addEventListener("touchend",end);
 sc.addEventListener("touchcancel",end);
})();
</script>

<script>
