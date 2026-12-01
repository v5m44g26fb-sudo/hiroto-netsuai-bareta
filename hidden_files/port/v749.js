/* ===== v749: notifications single header (drop the legacy pill header) + rows gain avatar and name line ===== */
(function(){
 if(window.__v749) return; window.__v749=true;
 var xa=document.querySelector("#xn-all");
 if(xa){ var hd=xa; while(hd && hd.parentElement && hd.parentElement.id!=="x-notif") hd=hd.parentElement; if(hd) hd.style.display="none"; }
 var list=document.querySelector("#x-notif-list"); if(!list || !window.MutationObserver) return;
 var PALETTE=["#e0245e","#1d9bf0","#00ba7c","#f91880","#7856ff","#ff8a00","#17bf63","#794bc4"];
 function restructure(row){
  if(row.dataset.v749) return; row.dataset.v749="1";
  var spans=row.querySelectorAll("span"); if(spans.length<2) return;
  var icon=spans[0], body=spans[spans.length-1];
  var text=(body.textContent||"").trim(); if(!text) return;
  var name=null, rest=text;
  var m1=text.match(/^(@\S+)\s+(.*)$/); var m2=text.match(/^(.+?)さんが(.*)$/); var m3=text.match(/新しいフォロワー：(@\S+)/);
  if(m1){ name=m1[1]; rest=m1[2]; }
  else if(m2){ name=m2[1]+"さん"; rest="が"+m2[2]; }
  else if(m3){ name=m3[1]; rest="さんがあなたをフォローしました"; }
  rest=rest.replace(/^\u304c/,"");
  if(!name) return;
  row.style.gap="10px";
  icon.style.flex="none"; icon.style.width="26px"; icon.style.textAlign="center";
  var av;
  if(name.indexOf("井汲大翔")>=0){
   av=document.createElement("img"); av.src="assets/ig-avatar.jpg"; av.alt="";
   av.style.cssText="width:40px;height:40px;border-radius:50%;object-fit:cover;flex:none";
  } else {
   var h=0; for(var i=0;i<name.length;i++) h=(h*31+name.charCodeAt(i))>>>0;
   av=document.createElement("div");
   av.textContent=name.replace(/^@/,"").charAt(0).toUpperCase();
   av.style.cssText="width:40px;height:40px;border-radius:50%;flex:none;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:900;font-size:16px;background:"+PALETTE[h%PALETTE.length];
  }
  row.insertBefore(av, body);
  body.style.flex="1"; body.style.minWidth="0";
  body.innerHTML="";
  var nm=document.createElement("div"); nm.style.cssText="font-weight:900;font-size:14.5px"; nm.textContent=name;
  var rs=document.createElement("div"); rs.style.cssText="font-size:14px;line-height:1.45"; rs.textContent=rest;
  body.appendChild(nm); body.appendChild(rs);
 }
 new MutationObserver(function(){ list.querySelectorAll(":scope > div").forEach(restructure); })
  .observe(list, {childList:true});
})();
</script>


<script>
