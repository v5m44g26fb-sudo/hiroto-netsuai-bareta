/* ===== v985: X bookmarks persist across reloads (keyed by handle|text) ===== */
(function(){
 var B=[]; try{ B=JSON.parse(localStorage.getItem("hiroto_bmk_v1")||"[]")||[]; }catch(e){ B=[]; }
 function save(){ try{ localStorage.setItem("hiroto_bmk_v1", JSON.stringify(B)); }catch(e){} }
 function keyOf(post){ var hd=post.querySelector(".hd"), tx=post.querySelector(".tx"); return (hd?hd.textContent.trim().split("・")[0].trim():"")+"|"+(tx?tx.textContent:""); }
 document.addEventListener("click",function(e){
   var b=e.target.closest?e.target.closest(".bm-btn"):null; if(!b) return;
   var post=b.closest("#v-x .post"); if(!post) return; var k=keyOf(post); if(!k) return;
   setTimeout(function(){ var on=!!b.style.color; var i=B.indexOf(k);
     if(on&&i<0){ B.push(k); save(); } if(!on&&i>=0){ B.splice(i,1); save(); } },0);
 },true);
 function restore(){ document.querySelectorAll("#v-x .post").forEach(function(p){ var b=p.querySelector(".bm-btn"); if(!b||b.dataset.v985) return; b.dataset.v985="1";
   if(B.indexOf(keyOf(p))>=0){ b.style.color="#1d9bf0"; b.style.opacity="1"; } }); }
 var sc=document.querySelector("#x-scroll");
 if(sc){ new MutationObserver(function(){ restore(); }).observe(sc,{childList:true,subtree:true}); }
 restore();
})();
</script>
<script>
