/* ===== v755: notifications tabs show their icon only when active (real X), mention pane empty state matches real X ===== */
(function(){
 if(window.__v755) return; window.__v755=true;
 var st=document.createElement("style");
 st.textContent="#v747-ntabs button svg{display:none}#v747-ntabs button.act svg{display:inline-block}";
 document.head.appendChild(st);
 var men=document.querySelector('#v747-ntabs [data-nt="men"]');
 if(men && !men.querySelector("svg")){
  men.insertAdjacentHTML("afterbegin", '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" style="vertical-align:-2px;margin-right:5px"><circle cx="12" cy="12" r="8.6"/><circle cx="10.6" cy="12" r="3"/><path d="M13.6 9.4v4.4a2 2 0 0 0 4-.5"/></svg>');
 }
 var me=document.querySelector("#x-men-empty");
 if(me){
  me.style.cssText="padding:34px 26px";
  me.innerHTML='<div style="font-size:26px;font-weight:900;color:#0f1419;line-height:1.35">会話に参加しよう</div>'
   +'<div style="color:#536471;font-size:14.5px;line-height:1.65;margin-top:10px">他のXユーザーから @ポストを受け取ると、通知がここに表示されます。</div>';
 }
})();
</script>


<script>
