/* ===== v811: the X DM send button gains the real app's empty
   state. v795 / v809 / v810 gave this to the X post and reply
   composers, but the direct-message composer inside #xdm-panel
   was left out: #xdm-send, the solid #1d9bf0 "送信" pill beside
   #xdm-in, stayed full blue even with an empty field, offering
   a message the real app never offers (its handler already
   refuses empty sends, so only the look lied). This layer owns
   only that button's state: opacity 0.5, disabled and a default
   cursor while #xdm-in is empty or whitespace; full opacity,
   enabled and a pointer cursor once it holds text. The
   elements are re-resolved on every check (the thread row is
   rebuilt on every open, but the check stays honest) and every
   write is change-guarded, so the 300ms poll is churn-free.
   Sending is untouched: the existing handler clears the field
   after a message lands, so the button falls back to pale by
   itself, and the thread logs, reply pools and every gate stay
   exactly as they were. No message text, reply pool or gate
   touched. ===== */
(function(){
 if(window.__v811) return; window.__v811=1;
 function sync(){
  var inp=document.querySelector("#xdm-in"), btn=document.querySelector("#xdm-send");
  if(!inp || !btn) return;
  var has=(inp.value||"").trim().length>0;
  var op=has? "1" : "0.5";
  if(btn.style.opacity!==op) btn.style.opacity=op;
  if(btn.disabled===has) btn.disabled=!has;
  var cur=has? "pointer" : "default";
  if(btn.style.cursor!==cur) btn.style.cursor=cur;
 }
 setInterval(sync,300);
 document.addEventListener("input",function(e){ if(e.target && e.target.id==="xdm-in") sync(); },true);
 document.addEventListener("click",function(){ setTimeout(sync,60); setTimeout(sync,400); },true);
 sync();
})();
</script>

<script>
