/* ===== v462: X's "see new posts" pill. Ambient and story posts
   used to drop straight into the timeline even while she was
   reading further down. Now, when new posts land while the
   timeline is scrolled, they are held back and the blue pill
   offers them; tapping it restores them at the top and scrolls
   up. At the top of the feed, posts arrive as before. ===== */
(function(){
 if(window.__v462) return; window.__v462=true;
 var vx=document.querySelector("#v-x"); if(!vx) return;
 var pill=document.createElement("button"); pill.type="button"; pill.id="v462-pill"; pill.textContent="↑ 新しい投稿を見る";
 vx.appendChild(pill);
 var held=[];
 var restoring=false;
 function scroller(){
   var el=document.querySelector("#x-pane-tl"); if(!el) return null;
   var n=el;
   while(n&&n!==vx){ var cs=getComputedStyle(n); if((cs.overflowY==="auto"||cs.overflowY==="scroll")&&n.scrollHeight>n.clientHeight+10) return n; n=n.parentElement; }
   return vx;
 }
 function syncPill(){
   if(held.length){ pill.textContent="↑ 新しい投稿を見る（"+held.length+"件）"; pill.classList.add("on"); }
   else pill.classList.remove("on");
 }
 pill.addEventListener("click",function(){
   var tl=document.querySelector("#x-pane-tl"); if(!tl) return;
   restoring=true;
   held.forEach(function(p){ tl.prepend(p); });
   held=[]; syncPill();
   var sc=scroller(); if(sc) sc.scrollTo({top:0,behavior:"smooth"});
   setTimeout(function(){ restoring=false; },700);
 });
 function arm(){
   var tl=document.querySelector("#x-pane-tl"); if(!tl) return false;
   new MutationObserver(function(muts){
     if(restoring) return;
     var sc=scroller(); if(!sc) return;
     var vxv=document.querySelector("#v-x");
     if(!vxv||!vxv.offsetParent) return;
     if(tl.style.display==="none") return;
     if(sc.scrollTop<160) return;
     muts.forEach(function(m){
       m.addedNodes.forEach(function(n){
         if(n.nodeType===1&&n.classList&&n.classList.contains("post")&&n.parentNode===tl){
           held.push(n); tl.removeChild(n);
         }
       });
     });
     if(held.length) syncPill();
   }).observe(tl,{childList:true});
   return true;
 }
 if(!arm()){ var iv=setInterval(function(){ if(arm()) clearInterval(iv); },1200); }
})();
</script>

<style>
#v463-np{display:flex;align-items:center;gap:11px;background:rgba(255,255,255,.14);border-radius:20px;padding:10px 12px;margin:2px 0 4px;color:#fff}
#v463-np img{width:44px;height:44px;border-radius:10px;object-fit:cover;background:rgba(255,255,255,.2);flex:none}
#v463-np .tt{font-size:13.5px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#v463-np .aa{font-size:12px;color:rgba(255,255,255,.65);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#v463-np button{width:36px;height:36px;border-radius:50%;border:none;background:rgba(255,255,255,.18);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;flex:none}
</style>
<script>
