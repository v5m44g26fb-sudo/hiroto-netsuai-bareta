/* ===== v741: X fixes - one profile tab row (v240 row drives, v740 replies merge in), search-mode header hides the centered logo, tab taps always close the search pane ===== */
(function(){
 if(window.__v741) return; window.__v741=true;
 var view=document.querySelector("#v-x"); if(!view) return;
 var st=document.createElement("style");
 st.textContent="#v740-tabs{display:none!important}"
  +"#x-ptab-replies{display:none!important}"
  +".appbar.v738-search>*:not(.x-searchbar):not(img.avatar){display:none!important}";
 document.head.appendChild(st);
 function v740btn(kind){
  var bar=document.getElementById("v740-tabs"); if(!bar) return null;
  return bar.querySelector('[data-v740tab="'+kind+'"]');
 }
 /* profile tabs: the original .x-ptabs row is the only visible row; sync v740's mode to it */
 var ptabs=view.querySelector(".x-ptabs");
 if(ptabs){
  ptabs.addEventListener("click", function(e){
   var b=e.target.closest("button"); if(!b) return;
   var t=b.dataset.t;
   var vb=v740btn(t==="replies"?"replies":"posts");
   if(vb) vb.click();
  }, true);
  setInterval(function(){
   var me=document.querySelector("#x-pane-me");
   if(!me || me.style.display==="none") return;
   var posts=document.querySelector("#x-me-posts");
   var rep=document.getElementById("v740-replies");
   var likes=document.getElementById("x-ptab-likes");
   var act=ptabs.querySelector("button.act");
   if(posts && posts.style.display!=="none" && rep && rep.style.display==="none" && likes && likes.style.display==="none" && act && act.dataset.t!=="posts"){
    ptabs.querySelectorAll("button").forEach(function(x){ x.classList.toggle("act", x.dataset.t==="posts"); });
   }
  }, 800);
 }
 /* any tab tap closes the search pane (the Following sub-tab left it open) */
 var xtabs=view.querySelector(".xtabs");
 if(xtabs){
  xtabs.addEventListener("click", function(){
   var pane=document.querySelector("#x-pane-search");
   if(pane) pane.style.display="none";
  }, true);
 }
 var homeBtn=view.querySelector('#x-nav [data-xn="home"]');
 if(homeBtn){
  homeBtn.addEventListener("click", function(){
   var pane=document.querySelector("#x-pane-search");
   if(pane) pane.style.display="none";
  }, true);
 }
})();
</script>

<script>
