/* ===== v809: the X composer gains the real app's empty state.
   The reply composer under a post learned this in v795 (its
   Post button sits pale and inactive while the field is empty),
   but the main composer was left out: #xc-post, the "ポストする"
   button in #x-compose's header, stayed solid #1d9bf0 blue even
   with an empty textarea, offering a post the real app never
   offers (its handler already refuses an empty post, so only
   the look lied). This layer owns only that button's state:
   opacity 0.5, disabled and a default cursor while #xc-text is
   empty or whitespace; full opacity, enabled and a pointer
   cursor once it holds text. The elements are re-resolved on
   every check (the composer is built once, but the check stays
   honest if it is ever rebuilt) and every write is
   change-guarded, so the 300ms poll is churn-free. Posting is
   untouched: the existing handler clears the field and closes
   the composer after a post, so the button falls back to pale
   by itself, and the v788 character ring beside it, the photo
   post flow and every gate stay exactly as they were. No post
   text, timeline, profile list or gate touched. ===== */
(function(){
 if(window.__v809) return; window.__v809=1;
 function sync(){
  var ta=document.querySelector("#xc-text"), btn=document.querySelector("#xc-post");
  if(!ta || !btn) return;
  var has=(ta.value||"").trim().length>0;
  var op=has? "1" : "0.5";
  if(btn.style.opacity!==op) btn.style.opacity=op;
  if(btn.disabled===has) btn.disabled=!has;
  var cur=has? "pointer" : "default";
  if(btn.style.cursor!==cur) btn.style.cursor=cur;
 }
 setInterval(sync,300);
 document.addEventListener("input",function(e){ if(e.target && e.target.id==="xc-text") sync(); },true);
 document.addEventListener("click",function(){ setTimeout(sync,60); setTimeout(sync,400); },true);
 sync();
})();
</script>

<script>
