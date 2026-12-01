/* ===== v1031: persist nao's own X posts (localStorage hiroto_xmine_v1) ===== */
(function(){
 var KEY="hiroto_xmine_v1", SEED="（このアカウント、今めちゃくちゃ見られてる…）";
 function load(){ try{ var a=JSON.parse(localStorage.getItem(KEY)||"[]"); return Array.isArray(a)?a.filter(function(x){return typeof x==="string"&&x&&x!==SEED;}):[]; }catch(e){ return []; } }
 function save(a){ try{ localStorage.setItem(KEY, JSON.stringify(a.slice(0,50))); }catch(e){} }
 var restoring=false;
 function restore(){
   var me=document.querySelector("#x-me-posts"), tl=document.querySelector("#x-pane-tl");
   if(!me||typeof postEl!=="function") return;
   var a=load(); if(!a.length) return;
   var existing={}; me.querySelectorAll(".tx").forEach(function(t){ existing[t.textContent]=1; });
   var fresh=a.filter(function(t){ return !existing[t]; });
   if(!fresh.length) return;
   restoring=true;
   fresh.slice().reverse().forEach(function(t){
     var p={n:"なお",h:"@nao_0324",t:t,m:["💬 0","🔁 0","❤️ 0"]};
     me.prepend(postEl(p,false));
     if(tl) tl.prepend(postEl(p,false));
   });
   restoring=false;
 }
 var tries=0; var iv=setInterval(function(){ tries++; restore(); if(tries>=8) clearInterval(iv); },900);
 var postBtn=document.querySelector("#xc-post");
 if(postBtn) postBtn.addEventListener("click",function(){
   var ta=document.querySelector("#xc-text"); var t=ta?ta.value.trim():"";
   if(!t) return; var a=load(); if(a.indexOf(t)<0){ a.unshift(t); save(a); }
 },true);
})();
</script>
<script>
