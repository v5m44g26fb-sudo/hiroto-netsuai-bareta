/* ===== v827: the X media viewers gain the real app's
   swipe-down-to-dismiss. v783 gave that gesture to the Photos
   viewer, v785/v805/v824 to every Instagram story-format
   player and v825 to the three X profile viewers, but the
   three X media viewers were left out of every round:
   #v730-xphoto (nao_ura's media tab, v730), #v735-xphoto
   (his media tab, v735) and #v743-xphoto (her own media
   tab, v743) could only be closed with their x button or a
   background tap, and a downward drag on the photo did
   nothing at all - unlike the real X, where pulling a
   photo down follows the finger and dismisses the viewer.
   This layer adds the same gesture, in v825's exact form:
   only a clearly vertical one-finger pull engages (dy>14
   to follow, dy>80 with |dx|<60 to dismiss), drags starting
   on a button or a form control never start, and the
   transform writes are change-guarded exactly as in
   v785/v805/v824/v825. Dismissing goes through each
   viewer's own close button, whose click runs the viewer's
   own close (display none) - no close logic is duplicated -
   and any engaged drag swallows its release click (with
   the programmatic close click exempted from the
   suppression window), so a short drag can never fall
   through to the viewer's background-tap close on release.
   The viewers are built lazily when their profile's media
   tab is first rendered, so the attach check polls lightly
   (700ms, dataset-guarded one-time wiring per viewer, the
   same cadence v825 uses). Images, captions, metrics,
   identities, gates and the tap-to-close behaviour are
   untouched. SMS untouched, per nao's 2026-11-14
   instruction to move on from SMS. ===== */
(function(){
 if(window.__v827) return; window.__v827=1;
 var css=document.createElement("style");
 css.textContent=".v827-view.v827-snap{transition:transform .2s ease}";
 document.head.appendChild(css);
 var TARGETS=[["#v730-xphoto","#v730-close"],["#v735-xphoto","#v735-xclose"],["#v743-xphoto","#v743-xclose"]];
 function setup(viewer, xSel){
  if(!viewer || viewer.dataset.v827) return;
  viewer.dataset.v827="1"; viewer.classList.add("v827-view");
  var sx=0, sy=0, dragging=false, dismiss=false, lastTy="", suppressUntil=0;
  function visible(){ return viewer.style.display==="flex"; }
  function setTy(v){ if(lastTy!==v){ lastTy=v; viewer.style.transform=v; } }
  viewer.addEventListener("touchstart",function(e){
   if(!visible()||e.touches.length!==1){ dragging=false; return; }
   if(e.target.closest&&e.target.closest("button,input,textarea")){ dragging=false; return; }
   sx=e.touches[0].clientX; sy=e.touches[0].clientY; dragging=true; dismiss=false;
  },{passive:true});
  viewer.addEventListener("touchmove",function(e){
   if(!dragging||e.touches.length!==1) return;
   var dy=e.touches[0].clientY-sy, dx=e.touches[0].clientX-sx;
   if(dy>14 && Math.abs(dx)<60 && dy>Math.abs(dx)*1.4){ setTy("translateY("+Math.round(dy*0.85)+"px)"); dismiss=dy>80; }
   else { if(lastTy) setTy(""); dismiss=false; }
  },{passive:true});
  function end(){
   if(!dragging) return; dragging=false;
   if(dismiss){
    setTy("");
    var xBtn=viewer.querySelector(xSel);
    suppressUntil=0;
    if(xBtn) xBtn.click();
    suppressUntil=Date.now()+450;
   } else if(lastTy){
    suppressUntil=Date.now()+450;
    viewer.classList.add("v827-snap");
    setTy("");
    setTimeout(function(){ viewer.classList.remove("v827-snap"); },220);
   }
  }
  viewer.addEventListener("touchend",end,{passive:true});
  viewer.addEventListener("touchcancel",end,{passive:true});
  viewer.addEventListener("click",function(e){
   if(Date.now()<suppressUntil){ suppressUntil=0; e.preventDefault(); e.stopPropagation(); }
  },true);
 }
 function attach(){
  for(var i=0;i<TARGETS.length;i++){
   var v=document.querySelector(TARGETS[i][0]);
   if(v) setup(v, TARGETS[i][1]);
  }
 }
 attach();
 setInterval(attach,700);
})();
</script>

<script>
