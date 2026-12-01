/* ===== v810: the X thread reply button gains the real app's
   empty state. v795 gave this to the detail view's reply
   composer (#xd-send) and v809 to the main composer, but the
   thread view's own reply bar was left out: #th-send, the
   "返信" button beside #th-text under a thread's post, stayed
   solid #1d9bf0 blue even with an empty field, offering a
   reply the real app never offers (its handler already refuses
   empty sends, so only the look lied). This layer owns only
   that button's state: opacity 0.5, disabled and a default
   cursor while #th-text is empty or whitespace; full opacity,
   enabled and a pointer cursor once it holds text. The
   elements are re-resolved on every check (the row is built
   once by the v8 thread layer, but the check stays honest if
   it is ever rebuilt) and every write is change-guarded, so
   the 300ms poll is churn-free. Sending is untouched: the
   existing handler clears the field after a reply lands, so
   the button falls back to pale by itself, and the thread's
   like-surge effect, the replies list and every gate stay
   exactly as they were. No post text, reply text or gate
   touched. ===== */
(function(){
 if(window.__v810) return; window.__v810=1;
 function sync(){
  var inp=document.querySelector("#th-text"), btn=document.querySelector("#th-send");
  if(!inp || !btn) return;
  var has=(inp.value||"").trim().length>0;
  var op=has? "1" : "0.5";
  if(btn.style.opacity!==op) btn.style.opacity=op;
  if(btn.disabled===has) btn.disabled=!has;
  var cur=has? "pointer" : "default";
  if(btn.style.cursor!==cur) btn.style.cursor=cur;
 }
 setInterval(sync,300);
 document.addEventListener("input",function(e){ if(e.target && e.target.id==="th-text") sync(); },true);
 document.addEventListener("click",function(){ setTimeout(sync,60); setTimeout(sync,400); },true);
 sync();
})();
</script>

<script>
