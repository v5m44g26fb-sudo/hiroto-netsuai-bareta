/* ===== v795: the X detail reply button gains the real app's
   empty-state. In the real X, the reply composer under a post shows
   its Post ("返信") button pale and inactive while the field is
   empty, and solid blue the moment text is present; here #xd-send
   was solid blue even with nothing to send (its handler already
   refused empty sends, so the look lied). This layer tracks #xd-in
   and mirrors that state only: opacity and the disabled flag are
   written change-guarded, it re-syncs when a detail view opens and
   after a send clears the field, and it never touches the reply
   text, the send handler, the replies list or any gate. ===== */
(function(){
 if(window.__v795) return; window.__v795=1;
 var inp=document.querySelector("#xd-in"), btn=document.querySelector("#xd-send");
 if(!inp||!btn) return;
 var last=null;
 function sync(){
  var has=inp.value.trim().length>0;
  if(has===last) return;
  last=has;
  btn.disabled=!has;
  btn.style.opacity=has?"1":"0.5";
  btn.style.cursor=has?"pointer":"default";
 }
 inp.addEventListener("input",sync);
 btn.addEventListener("click",function(){ setTimeout(function(){ last=null; sync(); },30); });
 document.addEventListener("click",function(e){
  if(e.target&&e.target.closest&&e.target.closest(".post")) setTimeout(sync,80);
 },false);
 sync();
})();
</script>

<script>
