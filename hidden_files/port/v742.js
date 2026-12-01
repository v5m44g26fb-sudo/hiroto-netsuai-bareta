/* ===== v742: her main X profile @nao_0324 - meta row (location/joined), header+avatar viewer, edit-profile sheet (real-X style) ===== */
(function(){
if(window.__v742) return; window.__v742 = true;
var $=function(s){return document.querySelector(s);};
var PIN='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#536471" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:3px"><path d="M12 21s-6.5-5.4-6.5-10.4a6.5 6.5 0 0 1 13 0C18.5 15.6 12 21 12 21Z"/><circle cx="12" cy="10.6" r="2.3"/></svg>';
var CAL='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#536471" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:3px"><rect x="3.5" y="5" width="17" height="16" rx="2"/><path d="M3.5 9.8h17M8 3v4M16 3v4"/></svg>';
var viewer=null, sheet=null;
function buildViewer(){
 var vx=$("#v-x"); if(!vx || viewer) return;
 viewer=document.createElement("div"); viewer.id="v742-viewer";
 viewer.style.cssText="position:absolute;inset:0;background:rgba(0,0,0,.96);z-index:270;display:none;flex-direction:column;align-items:center;justify-content:center";
 viewer.innerHTML='<button id="v742-vclose" style="position:absolute;top:12px;left:12px;width:36px;height:36px;border-radius:50%;border:none;background:rgba(255,255,255,.14);color:#fff;font-size:17px;cursor:pointer;display:flex;align-items:center;justify-content:center">✕</button>'
  +'<img loading="lazy" decoding="async" id="v742-vimg" src="" alt="" style="max-width:100%;max-height:82%;object-fit:contain">'
  +'<div style="color:#fff;font-size:13px;margin-top:14px;display:flex;align-items:center;gap:6px"><b>なお</b><span style="color:#71767b">@nao_0324</span></div>';
 vx.appendChild(viewer);
 viewer.addEventListener("click",function(e){ if(e.target!==document.getElementById("v742-vimg")) viewer.style.display="none"; });
}
function openViewer(srcImg, round){
 buildViewer(); if(!viewer) return;
 var im=document.getElementById("v742-vimg"); if(!im) return;
 im.src=srcImg;
 im.style.borderRadius=round?"50%":"0";
 im.style.width=round?"240px":"";
 im.style.height=round?"240px":"";
 im.style.objectFit=round?"cover":"contain";
 viewer.style.display="flex";
}
function parts(){
 var pane=$("#x-pane-me"); if(!pane) return null;
 var av=pane.querySelector('img[width="62"]'); if(!av) return null;
 var info=av.parentNode; if(!info) return null;
 var divs=info.querySelectorAll(":scope > div");
 if(divs.length<3) return null;
 return {pane:pane, info:info, av:av, name:divs[0], bio:divs[2], hdr:pane.querySelector(":scope > div")};
}
function buildSheet(){
 var vx=$("#v-x"); if(!vx || sheet) return;
 sheet=document.createElement("div"); sheet.id="v742-sheet";
 sheet.style.cssText="position:absolute;inset:0;background:#fff;z-index:265;display:none;flex-direction:column";
 sheet.innerHTML='<div style="display:flex;align-items:center;gap:14px;padding:12px 14px;border-bottom:1px solid #eff3f4">'
  +'<button id="v742-sclose" style="border:none;background:none;font-size:17px;cursor:pointer;width:34px;height:34px">✕</button>'
  +'<b style="font-size:16px;flex:1">プロフィールを編集</b>'
  +'<button id="v742-ssave" style="border:none;background:#0f1419;color:#fff;border-radius:999px;padding:7px 18px;font-size:13.5px;font-weight:800;cursor:pointer;font-family:inherit">保存</button></div>'
  +'<div style="padding:16px;overflow-y:auto">'
  +'<div style="font-size:12.5px;color:#536471;font-weight:700;margin-bottom:6px">名前</div>'
  +'<input id="v742-sname" type="text" maxlength="50" style="width:100%;box-sizing:border-box;border:1px solid #cfd9de;border-radius:8px;padding:10px 11px;font-family:inherit;font-size:14.5px;margin-bottom:16px">'
  +'<div style="font-size:12.5px;color:#536471;font-weight:700;margin-bottom:6px">自己紹介</div>'
  +'<textarea id="v742-sbio" rows="3" maxlength="160" style="width:100%;box-sizing:border-box;border:1px solid #cfd9de;border-radius:8px;padding:10px 11px;font-family:inherit;font-size:14.5px;line-height:1.55;resize:none"></textarea>'
  +'<div style="font-size:12px;color:#536471;margin-top:12px;line-height:1.6">ヘッダーとアイコンは、今のものが使われます。</div>'
  +'</div>';
 vx.appendChild(sheet);
 sheet.querySelector("#v742-sclose").addEventListener("click",function(){ sheet.style.display="none"; });
 sheet.querySelector("#v742-ssave").addEventListener("click",function(){
  var P=parts(); if(!P){ sheet.style.display="none"; return; }
  var nv=sheet.querySelector("#v742-sname").value.trim();
  var bv=sheet.querySelector("#v742-sbio").value.trim();
  if(nv) P.name.textContent=nv;
  if(bv) P.bio.textContent=bv;
  sheet.style.display="none";
  try{ toast("✔ <b>プロフィールを保存しました</b>"); }catch(e){}
 });
}
function openSheet(){
 buildSheet(); if(!sheet) return;
 var P=parts(); if(!P) return;
 sheet.querySelector("#v742-sname").value=P.name.textContent.trim();
 sheet.querySelector("#v742-sbio").value=P.bio.textContent.trim();
 sheet.style.display="flex";
}
function inject(){
 var P=parts(); if(!P) return;
 if(!document.getElementById("v742-meta")){
  var meta=document.createElement("div"); meta.id="v742-meta";
  meta.style.cssText="display:flex;gap:14px;flex-wrap:wrap;align-items:center;color:#536471;font-size:12.5px;margin-top:6px";
  meta.innerHTML='<span>'+PIN+'大阪府</span><span>'+CAL+'2019年12月からXを利用しています</span>';
  P.bio.parentNode.insertBefore(meta, P.bio.nextSibling);
 }
 if(!document.getElementById("v742-edit")){
  var btn=document.createElement("button"); btn.id="v742-edit"; btn.textContent="プロフィールを編集";
  btn.style.cssText="float:right;margin-top:4px;background:#fff;border:1px solid #cfd9de;color:#0f1419;border-radius:999px;padding:6px 14px;font-size:13px;font-weight:800;cursor:pointer;font-family:inherit";
  btn.addEventListener("click",function(e){ e.stopPropagation(); openSheet(); });
  P.info.insertBefore(btn, P.info.firstChild);
 }
 if(!P.av.dataset.v742){ P.av.dataset.v742="1"; P.av.style.cursor="pointer";
  P.av.addEventListener("click",function(){ openViewer(P.av.getAttribute("src"), true); }); }
 if(P.hdr && !P.hdr.dataset.v742){ P.hdr.dataset.v742="1"; P.hdr.style.cursor="pointer";
  P.hdr.addEventListener("click",function(){ openViewer("assets/night.jpg", false); }); }
}
setInterval(inject, 700);
window.__v742inject=inject;
})();
</script>
<script>
