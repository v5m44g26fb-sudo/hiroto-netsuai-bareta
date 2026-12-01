/* ===== v756: @ツイート stays inside the notifications screen (mentions shown in-panel, real X) ===== */
(function(){
 if(window.__v756) return; window.__v756=true;
 var notif=document.querySelector("#x-notif"); if(!notif) return;
 var list=document.querySelector("#x-notif-list");
 var nhead=document.querySelector("#v747-nhead");
 var menEmpty=document.querySelector("#x-men-empty");
 var menList=document.querySelector("#x-men-list");
 var menPane=document.querySelector("#x-pane-mention");
 if(!list || !menList || !menPane) return;
 var box=document.createElement("div");
 box.id="v756-menbox"; box.style.cssText="display:none;flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch";
 if(nhead && nhead.nextSibling) notif.insertBefore(box, nhead.nextSibling); else notif.appendChild(box);
 var allBtn=document.querySelector('#v747-ntabs [data-nt="all"]');
 var menBtn=document.querySelector('#v747-ntabs [data-nt="men"]');
 var mode="all";
 function setAct(){
  if(allBtn) allBtn.classList.toggle("act", mode==="all");
  if(menBtn) menBtn.classList.toggle("act", mode==="men");
 }
 function enterMen(){
  mode="men"; setAct();
  if(menEmpty) box.appendChild(menEmpty);
  box.appendChild(menList);
  list.style.display="none"; box.style.display="block";
 }
 function exitMen(){
  if(mode!=="men") return;
  mode="all"; setAct();
  if(menEmpty) menPane.appendChild(menEmpty);
  menPane.appendChild(menList);
  box.style.display="none"; list.style.display="";
 }
 if(menBtn){
  var mc=menBtn.cloneNode(true); menBtn.replaceWith(mc); menBtn=mc;
  menBtn.addEventListener("click", enterMen);
 }
 if(allBtn){
  var ac=allBtn.cloneNode(true); allBtn.replaceWith(ac); allBtn=ac;
  allBtn.addEventListener("click", exitMen);
 }
 setInterval(function(){
  if(mode==="men" && notif.style.display==="none") exitMen();
 }, 600);
})();
</script>


<script>
