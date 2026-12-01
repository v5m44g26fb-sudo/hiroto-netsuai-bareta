/* ===== v753: X home tab row matches real X (おすすめ/フォロー中/セレブ/ニュース/＋); trend, mentions, profile, bookmarks move to their real-X routes ===== */
(function(){
 if(window.__v753) return; window.__v753=true;
 var view=document.querySelector("#v-x"); if(!view) return;
 var xtabs=view.querySelector(".xtabs"); if(!xtabs) return;
 function toast(m){
  var t=document.querySelector("#v738-toast");
  if(t){ t.textContent=m; t.style.opacity="1"; if(t._tt) clearTimeout(t._tt); t._tt=setTimeout(function(){ t.style.opacity="0"; },1900); }
  else if(window.toast) toast(m);
 }
 var st=document.createElement("style");
 st.textContent='.xtabs [data-xtab="trend"],.xtabs [data-xtab="mention"],.xtabs [data-xtab="me"],.xtabs [data-xtab="bmk"]{display:none!important}'
 st.textContent+=".xtabs button.v753act{color:#0f1419;font-weight:900;border-bottom-color:#1d9bf0}";
 st.textContent+=".xtabs{overflow-x:auto;scrollbar-width:none}.xtabs::-webkit-scrollbar{display:none}.xtabs button{white-space:nowrap}";
 document.head.appendChild(st);
 var fol=xtabs.querySelector('[data-xtab="fol"]');
 function mkBtn(key, label){
  var b=document.createElement("button");
  b.dataset.v753=key; b.innerHTML=label;
  return b;
 }
 var celeb=mkBtn("celeb", "セレブ");
 var news=mkBtn("news", "ニュース");
 var add=mkBtn("add", '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" style="vertical-align:-3px"><path d="M12 4v16M4 12h16"/></svg>');
 if(fol && fol.nextSibling){ xtabs.insertBefore(celeb, fol.nextSibling); xtabs.insertBefore(news, celeb.nextSibling); xtabs.insertBefore(add, news.nextSibling); }
 else { xtabs.appendChild(celeb); xtabs.appendChild(news); xtabs.appendChild(add); }
 var mineKey=null;
 function clearMine(){ mineKey=null; xtabs.querySelectorAll("[data-v753]").forEach(function(b){ b.classList.remove("v753act"); }); }
 var busy=false;
 xtabs.addEventListener("click", function(e){
  if(busy) return;
  var mine=e.target.closest("[data-v753]");
  var std=e.target.closest("[data-xtab]");
  if(std && !mine) clearMine();
  if(!mine) return;
  if(mine.dataset.v753==="add"){ toast("タブの追加は飾りだよ"); return; }
  clearMine(); mineKey=mine.dataset.v753; mine.classList.add("v753act");
  var trend=xtabs.querySelector('[data-xtab="trend"]'); if(trend){ busy=true; trend.click(); busy=false; }
  var cat=mine.dataset.v753==="news" ? "ニュース" : "エンタメ";
  setTimeout(function(){
   var chip=document.querySelector('#x-pane-trend [data-cat="'+cat+'"]');
   if(chip) chip.click();
   var vis=[...document.querySelectorAll("#x-pane-trend .trend")].filter(function(r){ return r.style.display!=="none"; }).length;
   if(!vis){ var all=document.querySelector('#x-pane-trend [data-cat="すべて"]'); if(all) all.click(); }
  }, 60);
 });
 setInterval(function(){
  var tp=document.querySelector("#x-pane-trend");
  var on=mineKey && tp && tp.style.display!=="none";
  xtabs.querySelectorAll("[data-v753]").forEach(function(b){ b.classList.toggle("v753act", !!on && b.dataset.v753===mineKey); });
  if(on){ var tb=xtabs.querySelector('[data-xtab="trend"]'); if(tb) tb.classList.remove("act"); }
 }, 500);
 /* drawer: bookmarks row opens the bookmarks pane (real-X route) */
 var drawer=document.querySelector("#v738-drawer");
 if(drawer) drawer.addEventListener("click", function(e){
  var row=e.target.closest("div,button");
  if(!row) return;
  var txt=(row.textContent||"").trim();
  if(txt!=="ブックマーク") return;
  e.stopPropagation();
  drawer.classList.remove("on");
  var bmk=xtabs.querySelector('[data-xtab="bmk"]'); if(bmk) bmk.click();
  clearMine();
 }, true);
 /* notifications: @ツイート opens the mentions pane (real @ツイート content) */
 var menBtn=document.querySelector('#v747-ntabs [data-nt="men"]');
 if(menBtn){
  var clone=menBtn.cloneNode(true);
  menBtn.replaceWith(clone);
  clone.addEventListener("click", function(){
   var notif=document.querySelector("#x-notif"); if(notif) notif.style.display="none";
   var m=xtabs.querySelector('[data-xtab="mention"]'); if(m) m.click();
   clearMine();
   var bell=view.querySelector('#x-nav [data-xn="bell"]'); if(bell) bell.classList.remove("sel");
   var home=view.querySelector('#x-nav [data-xn="home"]'); if(home) home.classList.add("sel");
  });
 }
})();
</script>


<script>
