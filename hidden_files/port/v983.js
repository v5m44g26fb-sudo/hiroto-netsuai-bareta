/* ===== v983: follow state sync (profile <-> her list), his-list row profile cards ===== */
(function(){
 var KEY="hiroto_xfol193";
 function getLS(){ try{ return localStorage.getItem(KEY); }catch(e){ return null; } }
 function setLS(v){ try{ localStorage.setItem(KEY, v?"1":"0"); }catch(e){} }
 var mefol=document.querySelector("#x-pane-mefol");
 function syncHiroPill(){ var ls=getLS(); if(ls===null||!mefol) return; var on=ls==="1";
   mefol.querySelectorAll("div").forEach(function(row){ if(!row.querySelector||!row.querySelector("[data-v739fb]")) return; if(!(row.textContent||"").includes("@193hiroto")) return;
     var fb=row.querySelector("[data-v739fb]"); if(!fb||fb.dataset.v739fb!=="fol") return;
     var tgt=on?"フォロー中":"フォローする"; if(fb.textContent!==tgt) fb.textContent=tgt; fb.dataset.on=on?"":"1";
     fb.style.background=on?"#fff":"#0f1419"; fb.style.color=on?"#0f1419":"#fff"; fb.style.border=on?"1px solid #cfd9de":"none"; });
 }
 if(mefol){ new MutationObserver(function(){ syncHiroPill(); }).observe(mefol,{childList:true,subtree:true});
   mefol.addEventListener("click",function(e){ var fb=e.target.closest?e.target.closest("[data-v739fb]"):null; if(!fb) return; var row=fb.closest("div");
     setTimeout(function(){ if(row&&(row.textContent||"").includes("@193hiroto")) setLS(fb.textContent==="フォロー中"); },0); },true); }
 var hisp=document.querySelector("#x-pane-hisprof");
 function syncHisBtn(){ var ls=getLS(); if(ls===null||!hisp) return; var on=ls==="1"; var fb=hisp.querySelector("#v735-follow"); if(!fb) return;
   var tgt2=on?"フォロー中":"フォローする"; if(fb.textContent!==tgt2) fb.textContent=tgt2;
   fb.style.cssText=(on?"background:#fff;color:#0f1419;border:1.5px solid #cfd9de":"background:#0f1419;color:#fff;border:1.5px solid #0f1419")+";border-radius:999px;padding:7px 16px;font-family:inherit;font-size:13.5px;font-weight:800;cursor:pointer"; }
 if(hisp){ new MutationObserver(function(){ syncHisBtn(); }).observe(hisp,{childList:true,subtree:true}); }
 var card=null;
 function closeCard(){ if(card){ card.remove(); card=null; } }
 document.addEventListener("click",function(e){
   if(!e.target.closest) return;
   var row=e.target.closest("#v737-list > div"); if(!row) return;
   if(e.target.closest("button")) return;
   var nameEl=row.querySelector("b"); if(!nameEl) return;
   var handle="", bio="";
   row.querySelectorAll("span").forEach(function(s){ var t=s.textContent||""; if(!handle&&t.trim().startsWith("@")) handle=t.trim(); });
   var bioEl=row.querySelector("span > span:last-child"); if(bioEl) bio=bioEl.textContent;
   var rowBtn=row.querySelector("[data-v737fb]");
   closeCard();
   card=document.createElement("div");
   card.style.cssText="position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:9990;display:flex;align-items:flex-end;justify-content:center";
   card.innerHTML='<div style="background:#fff;width:100%;max-width:430px;border-radius:18px 18px 0 0;padding:20px 18px 26px">'
     +'<div style="display:flex;gap:12px;align-items:center"><img loading="lazy" decoding="async" src="assets/default-avatar.svg" width="52" height="52" alt="" style="border-radius:50%">'
     +'<span><b style="font-size:16.5px"></b><span style="display:block;color:#536471;font-size:13px"></span></span></div>'
     +'<div class="v983-bio" style="font-size:14px;line-height:1.6;margin-top:12px"></div>'
     +'<button class="v983-fol" style="margin-top:16px;width:100%;border-radius:999px;padding:10px;font-family:inherit;font-size:14px;font-weight:800;cursor:pointer"></button>'
     +'<button class="v983-close" style="margin-top:9px;width:100%;background:none;border:none;font-family:inherit;font-size:13.5px;color:#536471;cursor:pointer;padding:6px">閉じる</button></div>';
   card.querySelector("b").textContent=nameEl.textContent;
   card.querySelector("span > span").textContent=handle;
   card.querySelector(".v983-bio").textContent=bio;
   var fol=card.querySelector(".v983-fol");
   function paintFol(){ var following=!!(rowBtn&&rowBtn.dataset.on==="1"); fol.textContent=following?"フォロー中":"フォローする"; fol.style.background=following?"#fff":"#0f1419"; fol.style.color=following?"#0f1419":"#fff"; fol.style.border=following?"1px solid #cfd9de":"none"; }
   if(rowBtn){ paintFol(); fol.addEventListener("click",function(){ rowBtn.dispatchEvent(new MouseEvent("click",{bubbles:true})); setTimeout(paintFol,30); }); }
   else { fol.textContent="フォロー中"; fol.style.background="#fff"; fol.style.color="#0f1419"; fol.style.border="1px solid #cfd9de"; fol.disabled=true; }
   card.querySelector(".v983-close").addEventListener("click",closeCard);
   card.addEventListener("click",function(ev){ if(ev.target===card) closeCard(); });
   document.body.appendChild(card);
 },true);
})();
</script>
<script>
