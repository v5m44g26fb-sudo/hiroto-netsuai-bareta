/* ===== v752: X account drawer - Lists row opens a real-X style Lists pane (pinned + your lists + member detail) ===== */
(function(){
if(window.__v752) return; window.__v752=true;
var $=function(s){return document.querySelector(s);};
var $$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s));};
var VER='<svg width="15" height="15" viewBox="0 0 24 24" fill="#1d9bf0" style="flex:none"><path d="M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.9-.81-3.91s-2.52-1.27-3.91-.81c-.66-1.31-1.91-2.19-3.34-2.19s-2.67.88-3.33 2.19c-1.4-.46-2.91-.2-3.92.81s-1.26 2.52-.8 3.91C1.88 9.33 1 10.57 1 12s.88 2.67 2.19 3.34c-.46 1.39-.21 2.9.8 3.91s2.52 1.26 3.91.81c.67 1.31 1.91 2.19 3.34 2.19s2.68-.88 3.34-2.19c1.39.45 2.9.2 3.91-.81s1.27-2.52.81-3.91c1.31-.67 2.19-1.91 2.19-3.34zm-11.71 4.2L6.8 12.46l1.41-1.42 2.26 2.26 4.8-5.23 1.47 1.36-6.2 6.77z"/></svg>';
var LOCK='<svg width="13" height="13" viewBox="0 0 24 24" fill="#536471" style="flex:none;vertical-align:-2px"><path d="M12 2a5 5 0 0 0-5 5v3H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1V7a5 5 0 0 0-5-5zm-3 8V7a3 3 0 1 1 6 0v3H9z"/></svg>';
var PIN='<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" style="vertical-align:-3px;margin-right:5px"><path d="M16 3a1 1 0 0 1 1 1v5.2l2.3 3.4a1 1 0 0 1-.83 1.55H13v6.35l-2 2-2-2v-6.35H5.53A1 1 0 0 1 4.7 12.6L7 9.2V4a1 1 0 0 1 1-1h8z"/></svg>';
var LISTS=[
 {name:"推し活", desc:"大翔と公式のお知らせだけを追うリスト", cover:"assets/ig-gen-stage.jpg", sq:"assets/ig-avatar.jpg", members:[
  {name:"井汲大翔", h:"@193hiroto", img:"assets/ig-avatar.jpg", ver:true, his:true},
  {name:"井汲大翔スタッフ", h:"@193hiroto_staff", img:"assets/default-avatar.svg", ver:true},
  {name:"ファンミーティング公式", h:"@193_fanmi_info", img:"assets/default-avatar.svg", ver:false}
 ]},
 {name:"いつもの3人", desc:"ゆい・みさき・りなの近況チェック用", cover:"", sq:"", members:[
  {name:"ゆい", h:"@yui_s", emoji:"🍓", col:"#e879a0", ver:false},
  {name:"みさき", h:"@msa_ki", emoji:"🌊", col:"#7a9cc6", ver:false},
  {name:"りな", h:"@rina_rin", emoji:"🎀", col:"#b48ec9", ver:false}
 ]}
];
var pinned={}, view="index", cur=0, prevPane=null;
var pane=document.createElement("div"); pane.id="x-pane-lists"; pane.style.display="none";
var scroll=$("#x-scroll"); if(!scroll) return; scroll.appendChild(pane);
var PANES=["tl","trend","mention","me","search","subprof","hisprof","mefol","hisfollist","subfol","fol","bmk","grok","msg"];
function headHTML(title,sub,backId){
 return '<div style="display:flex;align-items:center;gap:10px;padding:9px 12px;background:rgba(255,255,255,.92);position:sticky;top:0;z-index:5">'
  +'<button id="'+backId+'" style="background:none;border:none;font-size:19px;cursor:pointer;padding:2px 4px">‹</button>'
  +'<span style="min-width:0"><b style="font-size:16px">'+title+'</b><span style="display:block;color:#536471;font-size:12px">'+sub+'</span></span></div>';
}
function listRow(L,i){
 var d=document.createElement("div");
 d.setAttribute("data-v752list",""+i);
 d.style.cssText="display:flex;gap:12px;align-items:center;padding:12px 14px;border-bottom:1px solid #eff3f4;cursor:pointer";
 var sq=L.sq
  ? '<img loading="lazy" decoding="async" src="'+L.sq+'" width="48" height="48" alt="" style="border-radius:12px;object-fit:cover;flex:none">'
  : '<span style="width:48px;height:48px;border-radius:12px;flex:none;background:linear-gradient(135deg,#e879a0,#b48ec9);display:inline-flex;align-items:center;justify-content:center"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.9"><circle cx="9" cy="8.5" r="3.4"/><circle cx="17" cy="9.5" r="2.7"/><path d="M3.5 19.5c1-3.2 3-4.5 5.5-4.5s4.5 1.3 5.5 4.5M14.8 15.3c2.3.2 3.9 1.4 4.7 4"/></svg></span>';
 d.innerHTML=sq+'<span style="flex:1;min-width:0"><span style="display:flex;align-items:center;gap:5px"><b style="font-size:15px">'+L.name+'</b>'+LOCK+'</span>'
  +'<span style="display:block;color:#536471;font-size:12.5px;margin-top:2px">'+L.members.length+'人のメンバー ・ 非公開</span>'
  +'<span style="display:block;font-size:13px;margin-top:2px;line-height:1.5;color:#0f1419">'+L.desc+'</span></span>'
  +(pinned[i]?'<span style="flex:none;color:#1d9bf0">'+PIN+'</span>':"");
 d.addEventListener("click",function(){ cur=i; view="detail"; render(); var sc=$("#x-scroll"); if(sc) sc.scrollTop=0; });
 return d;
}
function memberRow(it){
 var d=document.createElement("div");
 d.style.cssText="display:flex;gap:11px;align-items:flex-start;padding:12px 14px;border-bottom:1px solid #eff3f4";
 var ava;
 if(it.emoji) ava='<span style="background:'+it.col+';width:44px;height:44px;font-size:19px;flex:none;border-radius:50%;display:inline-flex;align-items:center;justify-content:center">'+it.emoji+'</span>';
 else ava='<img loading="lazy" decoding="async" src="'+it.img+'" width="44" height="44" alt="" style="border-radius:50%;object-fit:cover;flex:none">';
 d.innerHTML=ava+'<span style="flex:1;min-width:0"><span style="display:flex;align-items:center;gap:4px"><b style="font-size:14.5px">'+it.name+'</b>'+(it.ver?VER:"")+'</span>'
  +'<span style="display:block;color:#536471;font-size:12.5px;margin-top:1px">'+it.h+'</span></span>'
  +'<span style="flex:none;border:1px solid #cfd9de;color:#0f1419;border-radius:999px;padding:5px 13px;font-size:12.5px;font-weight:700;margin-top:2px">フォロー中</span>';
 if(it.his){ d.style.cursor="pointer"; d.addEventListener("click",function(){ openHis(); }); }
 return d;
}
function openHis(){
 var un=false; try{ un=(state.chapter||0)>=2 || state.phase==="scandal" || !!state._subPublic; }catch(e){}
 pane.style.display="none";
 if(un && typeof window.__v735openHis==="function"){ window.__v735openHis(); }
 else { var tl=$("#x-pane-tl"); if(tl) tl.style.display="block"; try{ show("hisig"); }catch(e){} }
}
function render(){
 if(view==="detail"){ renderDetail(); return; }
 pane.innerHTML=headHTML("リスト","@nao_0324","v752-back")
  +'<div style="padding:14px 14px 4px;font-size:15px;font-weight:900">固定したリスト</div>'
  +'<div id="v752-pinned"></div>'
  +'<div style="padding:16px 14px 4px;font-size:15px;font-weight:900">あなたのリスト</div>'
  +'<div id="v752-mine"></div>';
 var bk=$("#v752-back"); if(bk) bk.addEventListener("click", closeLists);
 var pinBox=$("#v752-pinned");
 var any=false;
 LISTS.forEach(function(L,i){ if(pinned[i]){ any=true; pinBox.appendChild(listRow(L,i)); } });
 if(!any){
  var em=document.createElement("div"); em.id="v752-pin-empty";
  em.style.cssText="padding:8px 14px 2px;color:#536471;font-size:13px;line-height:1.65";
  em.textContent="まだ固定したリストはありません。リストを開いて「固定する」を押すと、ここに並びます";
  pinBox.appendChild(em);
 }
 var mine=$("#v752-mine");
 LISTS.forEach(function(L,i){ mine.appendChild(listRow(L,i)); });
}
function renderDetail(){
 var L=LISTS[cur];
 var cover=L.cover
  ? '<div style="height:88px;background:url('+L.cover+') center 45%/cover"></div>'
  : '<div style="height:88px;background:linear-gradient(135deg,#e879a0,#b48ec9)"></div>';
 var sq=L.sq
  ? '<img loading="lazy" decoding="async" src="'+L.sq+'" width="56" height="56" alt="" style="border-radius:14px;object-fit:cover;margin-top:-26px;border:3px solid #fff">'
  : '<span style="width:56px;height:56px;border-radius:14px;margin-top:-26px;border:3px solid #fff;background:linear-gradient(135deg,#e879a0,#b48ec9);display:inline-flex;align-items:center;justify-content:center"><svg width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.9"><circle cx="9" cy="8.5" r="3.4"/><circle cx="17" cy="9.5" r="2.7"/><path d="M3.5 19.5c1-3.2 3-4.5 5.5-4.5s4.5 1.3 5.5 4.5M14.8 15.3c2.3.2 3.9 1.4 4.7 4"/></svg></span>';
 pane.innerHTML=headHTML(L.name,"@nao_0324 のリスト","v752-dback")+cover
  +'<div style="padding:0 14px"><div style="display:flex;align-items:flex-end;justify-content:space-between">'+sq
  +'<button id="v752-pinbtn" style="'+(pinned[cur]
    ? "background:#fff;color:#0f1419;border:1.5px solid #cfd9de"
    : "background:#0f1419;color:#fff;border:1.5px solid #0f1419")
    +';border-radius:999px;padding:7px 16px;font-family:inherit;font-size:13.5px;font-weight:800;cursor:pointer">'+(pinned[cur]?"固定を外す":"固定する")+'</button></div>'
  +'<div style="display:flex;align-items:center;gap:5px;margin-top:4px"><span style="font-size:18px;font-weight:900">'+L.name+'</span>'+LOCK+'</div>'
  +'<div style="font-size:13.5px;margin-top:5px;line-height:1.6">'+L.desc+'</div>'
  +'<div style="color:#536471;font-size:12.5px;margin-top:5px">'+L.members.length+'人のメンバー ・ 非公開リスト</div></div>'
  +'<div style="padding:16px 14px 4px;font-size:15px;font-weight:900;border-top:1px solid #eff3f4;margin-top:14px">メンバー</div>'
  +'<div id="v752-members"></div>';
 var bk=$("#v752-dback"); if(bk) bk.addEventListener("click",function(){ view="index"; render(); var sc=$("#x-scroll"); if(sc) sc.scrollTop=0; });
 var pb=$("#v752-pinbtn"); if(pb) pb.addEventListener("click",function(){ pinned[cur]=!pinned[cur]; renderDetail(); });
 var mb=$("#v752-members");
 L.members.forEach(function(it){ mb.appendChild(memberRow(it)); });
}
function openLists(){
 prevPane=null;
 PANES.forEach(function(k){ var p=$("#x-pane-"+k); if(p && p.style.display!=="none" && !prevPane) prevPane=k; });
 PANES.forEach(function(k){ var p=$("#x-pane-"+k); if(p) p.style.display="none"; });
 var th=$("#x-thread"); if(th) th.style.display="none";
 view="index"; render(); pane.style.display="block";
 var sc=$("#x-scroll"); if(sc) sc.scrollTop=0;
}
function closeLists(){
 pane.style.display="none";
 var p=$("#x-pane-"+(prevPane||"tl")); if(p) p.style.display="block";
 var sc=$("#x-scroll"); if(sc) sc.scrollTop=0;
}
window.__v752openLists=openLists;
document.addEventListener("click",function(e){
 var b=e.target && e.target.closest ? e.target.closest("#v738-list") : null;
 if(!b) return;
 e.preventDefault(); e.stopPropagation();
 var dr=$("#v738-drawer"); if(dr) dr.classList.remove("on");
 openLists();
}, true);
try{
 $$("[data-xtab]").forEach(function(b){ b.addEventListener("click",function(){ if(pane.style.display!=="none") pane.style.display="none"; }, true); });
}catch(e){}
})();
</script>


<script>
