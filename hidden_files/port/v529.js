/* ===== v529: X fixes — bookmark tab collects the posts the bookmark
   button actually saves (collector + icon state, in the sources),
   post detail shows the post's own impressions count, Grok close
   restores the nav selection; and the search pane's suggestion
   chips are filled on first open, not only after a search. ===== */
(function(){
 if(window.__v529) return; window.__v529=true;
 var nav=document.querySelector('#x-nav [data-xn="search"]'); if(!nav) return;
 nav.addEventListener("click",function(){ setTimeout(function(){
   var sug=document.querySelector("#x-sug"); if(!sug||sug.children.length) return;
   var words=(typeof state!=="undefined"&&state.phase==="prologue")?X_SUGS_PRO:X_SUGS;
   words.forEach(function(w){ var b=document.createElement("button"); b.innerHTML='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#536471" stroke-width="2.4" stroke-linecap="round" style="vertical-align:-2px;margin-right:5px"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>'+w;
     b.addEventListener("click",function(){ var q=document.querySelector("#x-q"); if(q) q.value=w; doSearch(w); });
     sug.appendChild(b); });
 },80); });
})();
</script>
<style>
/* v530: phone + Safari sheets sat at z 954/955, above the status bar
   (z 150), so the clock / island / battery vanished inside them.
   They now sit at 145 like the other apps. Also the SE / BGM rows'
   ON/OFF buttons rendered as raw UA buttons with an invisible state;
   they get the same pill styling as the vibration row. */
#r5-se-row .seg, #r5-bgm-row .seg{ display:inline-flex; gap:8px; }
#r5-se-row .seg button, #r5-bgm-row .seg button{ border:1px solid #d9d9de; background:#fff; color:#111; border-radius:999px; padding:6px 14px; font-size:13px; font-weight:700; cursor:pointer; }
#r5-se-row .seg button.on, #r5-bgm-row .seg button.on{ background:#ffd60a; border-color:#ffd60a; }
</style>
<style>
/* v535: POV reader header — the live clock chip (#pov-now) sat in the
   header row and squeezed the episode subtitle into a mid-date wrap
   (the same date/time already appears as note pills in the body).
   Chip retired from the header; subtitle gets the full row. */
#pov-now{ display:none !important; }
.pov-head > span{ flex:1; min-width:0; }
.pov-head .sb{ white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
#pov-skip{ white-space:nowrap; flex:none; }
</style>

<script>
