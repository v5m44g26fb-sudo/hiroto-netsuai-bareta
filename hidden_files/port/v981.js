/* ===== v981: detail reply likes persist, heart glyph kept, quote box jumps to source post ===== */
(function(){
 var L={}; try{ L=JSON.parse(localStorage.getItem("hiroto_xdlike_v1")||"{}")||{}; }catch(e){ L={}; }
 function save(){ try{ localStorage.setItem("hiroto_xdlike_v1", JSON.stringify(L)); }catch(e){} }
 function replyText(row){ if(!row||!row.children[1]) return ""; var d=row.children[1].querySelector("div"); return d?d.textContent.trim():""; }
 function parentKey(){ var body=document.querySelector("#xd-body"); if(!body||!body.children[1]) return ""; var m=(body.textContent||"").match(/@[A-Za-z0-9_]+/); return (m?m[0]:"")+"|"+body.children[1].textContent.trim(); }
 function likeKey(row){ var t=replyText(row); return t?parentKey()+"::"+t:""; }
 function bumpLikeSpan(sp,delta){ var b=sp.querySelector("b"); if(b){ b.textContent=((parseInt((b.textContent||"").replace(/[^0-9]/g,""),10)||0)+delta).toLocaleString("ja-JP"); return; } var done=false; [...sp.childNodes].forEach(function(cn){ if(!done&&cn.nodeType===3&&/[0-9]/.test(cn.nodeValue)){ cn.nodeValue=cn.nodeValue.replace(/([0-9,]+)/,function(m){ return (parseInt(m.replace(/,/g,""),10)+delta).toLocaleString("ja-JP"); }); done=true; } }); }
 function applyRow(row){ var key=likeKey(row); if(!key||!L[key]) return; var sp=row.querySelector(".xd-like"); if(!sp||sp.dataset.v981) return; sp.dataset.v981="1"; sp.dataset.on="1"; sp.style.color="#f91880"; sp.style.fontWeight="700";
   var svg=sp.querySelector("svg"); if(svg){ svg.setAttribute("fill","#f91880"); svg.removeAttribute("stroke"); } bumpLikeSpan(sp,1); }
 var box=document.querySelector("#xd-replies");
 if(box){ new MutationObserver(function(){ box.querySelectorAll(".xd-reply").forEach(applyRow); }).observe(box,{childList:true,subtree:true}); }
 document.addEventListener("click",function(e){
   var sp=e.target.closest?e.target.closest(".xd-like"):null; if(!sp) return;
   setTimeout(function(){ var on=sp.dataset.on==="1"; var n=parseInt((sp.textContent||"").replace(/[^0-9]/g,""),10)||0;
     if(!sp.querySelector("svg") && !/🤍|❤️/.test(sp.textContent)) sp.innerHTML=(on?"❤️ ":"🤍 ")+"<b>"+n+"</b>";
     var row=sp.closest(".xd-reply"); var key=likeKey(row); if(!key) return;
     if(on){ L[key]=1; sp.dataset.v981="1"; } else { delete L[key]; delete sp.dataset.v981; }
     save();
   },0);
 },true);
 document.addEventListener("click",function(e){
   var q=e.target.closest?e.target.closest("#xd-q"):null; if(!q) return;
   var cands=[...q.querySelectorAll("div")].map(function(d){ return d.textContent.trim(); }).filter(function(t){ return t&&!/@[A-Za-z0-9_]+\s*・/.test(t); });
   var qt=cands.sort(function(a,b){ return b.length-a.length; })[0]||""; if(!qt) return;
   var target=null;
   var posts=[...document.querySelectorAll("#x-pane-tl .post, #x-pane-search .post, #x-pane-mention .post, #x-me-posts .post")];
   posts.forEach(function(p){ if(target) return; var tx=p.querySelector(".tx"); if(tx&&tx.textContent.trim()===qt) target=p; });
   if(!target&&qt.length>=12) posts.forEach(function(p){ if(target) return; var tx=p.querySelector(".tx"); if(tx&&(tx.textContent.includes(qt)||qt.includes(tx.textContent.trim()))) target=p; });
   if(!target) return;
   var back=document.querySelector("#xd-back"); if(back) back.dispatchEvent(new MouseEvent("click",{bubbles:true}));
   setTimeout(function(){ target.dispatchEvent(new MouseEvent("click",{bubbles:true})); },380);
 },true);
 var det=document.querySelector("#x-detail");
 if(det){ new MutationObserver(function(){ var q=document.querySelector("#xd-q"); if(q){ q.style.cursor="pointer"; q.title="元のポストを開く"; } }).observe(det,{childList:true,subtree:true}); }
})();
</script>
<script>
