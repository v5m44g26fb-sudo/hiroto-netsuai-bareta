/* ===== v740: her main X profile @nao_0324 - Replies tab (real-X style; scandal replies go defiant) ===== */
(function(){
 if(window.__v740) return; window.__v740=true;
 var $=function(s){return document.querySelector(s);};
 var NORMAL=[
  {to:"@yui_s", t:"サウナ3セット目で整いすぎて、返事が遅れただけだよ笑 今度は外気浴まで付き合って", tm:"2時間前", m:["3","1","18"]},
  {to:"@193hiroto", t:"今日の投稿、保存しました…！ 次の現場も絶対いきます", tm:"5時間前", m:["1","0","12"]},
  {to:"@msa_ki", t:"その店、今度つれてって！ エビあるなら即決でいいよ", tm:"昨日", m:["2","0","9"]},
  {to:"@rina_rin", t:"チケットの件、取れたらすぐ連絡するね。当たりますよーに", tm:"昨日", m:["1","0","7"]}
 ];
 var HOT=[
  {to:"@hiroto_honmei", t:"本垢にまで来て説教、ご苦労さま。サブで言ったこと、ここでも同じだよ。引っ込める気はないから", tm:"26分前", m:["2,314","8,930","31,204"], imp:"212"},
  {to:"@tsuho_matsuri", t:"通報はご自由に。こっちは鍵もかけないし、逃げもしないから。何回でもどうぞ", tm:"41分前", m:["1,876","7,402","26,511"], imp:"187"},
  {to:"@matome_hayai", t:"まとめに本垢まで載せてくれてありがとう。おかげでフォロワー増えたよ。拡散って、止めたい側が一番がんばるんだね", tm:"1時間前", m:["3,052","11,208","38,940"], imp:"264"}
 ];
 var curTab="posts";
 function scandal(){ try{ return typeof state!=="undefined" && state.phase==="scandal"; }catch(e){ return false; } }
 function tabStyle(on){ return "flex:1;background:none;border:none;padding:11px 0;font-family:inherit;font-size:14px;cursor:pointer;"+(on?"font-weight:900;border-bottom:3px solid #1d9bf0":"color:#536471"); }
 function build(){
  var prof=$("#x-pane-me"); if(!prof) return false;
  var posts=$("#x-me-posts"); if(!posts) return false;
  if(document.getElementById("v740-tabs")) return true;
  var bar=document.createElement("div");
  bar.id="v740-tabs";
  bar.style.cssText="display:flex;border-bottom:1px solid #eff3f4;border-top:1px solid #eff3f4;margin-top:6px";
  bar.innerHTML='<button data-v740tab="posts">ポスト</button><button data-v740tab="replies">返信</button>';
  prof.insertBefore(bar, posts);
  var rbox=document.createElement("div");
  rbox.id="v740-replies"; rbox.style.display="none";
  prof.insertBefore(rbox, posts.nextSibling);
  Array.prototype.forEach.call(bar.querySelectorAll("[data-v740tab]"), function(b){
   b.addEventListener("click", function(){ curTab=b.dataset.v740tab; apply(); });
  });
  apply();
  return true;
 }
 function apply(){
  var bar=document.getElementById("v740-tabs"); if(!bar) return;
  Array.prototype.forEach.call(bar.querySelectorAll("[data-v740tab]"), function(b){
   b.style.cssText=tabStyle(b.dataset.v740tab===curTab);
  });
  var posts=$("#x-me-posts"), rbox=document.getElementById("v740-replies"), fl=document.getElementById("x-fl-btn");
  if(curTab==="replies"){
   if(posts) posts.style.display="none";
   if(fl) fl.style.display="none";
   if(rbox){ rbox.style.display="block"; renderReplies(rbox); }
  } else {
   if(posts) posts.style.display="";
   if(fl) fl.style.display="";
   if(rbox) rbox.style.display="none";
  }
 }
 function renderReplies(rbox){
  rbox.innerHTML="";
  if(typeof postEl!=="function") return;
  var list=scandal()? HOT.concat(NORMAL) : NORMAL;
  list.forEach(function(R){
   var wrap=document.createElement("div");
   var ctx=document.createElement("div");
   ctx.style.cssText="padding:10px 14px 0;color:#536471;font-size:12.5px";
   ctx.textContent="返信先: "+R.to+" さん";
   wrap.appendChild(ctx);
   wrap.appendChild(postEl({n:"なお", h:"@nao_0324", tm:R.tm, t:R.to+" "+R.t, m:R.m, imp:R.imp}, !!R.imp));
   rbox.appendChild(wrap);
  });
 }
 function wire(){
  var prof=$("#x-pane-me"); if(!prof) return;
  if(prof.style.display==="none"){ if(curTab!=="posts"){ curTab="posts"; apply(); } return; }
  build();
 }
 try{ setInterval(wire, 1000); }catch(e){}
})();
</script>


<script>
