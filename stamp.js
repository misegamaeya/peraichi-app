// 「調整中」のハンコ（12/25 胡内さん・K1083）。消す時は下の STAMP_ON を false にするだけ（次に開いた時から消える）
(function(){
  var STAMP_ON = true;
  if (!STAMP_ON) return;
  window.__stamp = 1;
  try { if (window.parent !== window && window.parent.__stamp) return; } catch (e) {}   // 外側にもう出ている時は重ねない
  var css = '#kstamp{position:fixed;inset:0;z-index:2147483647;pointer-events:none;display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(255,255,255,.84);-webkit-user-select:none;user-select:none;font-family:"Hiragino Sans","Yu Gothic UI",Meiryo,sans-serif}'
    + '#kstamp b{box-sizing:border-box;width:66vw;padding:.12em 0;border:1.4vw solid #C8102E;border-radius:4vw;color:#C8102E;font-size:17vw;line-height:1.35;font-weight:900;text-align:center;white-space:nowrap;transform:rotate(-10deg)}'
    + '#kstamp span{margin-top:7vw;font-size:clamp(15px,2.2vw,28px);font-weight:700;color:#1B1F2E}'
    + '@media (prefers-color-scheme:dark){#kstamp{background:rgba(10,11,16,.84)}#kstamp b{border-color:#FF4D5E;color:#FF4D5E}#kstamp span{color:#EEF0F5}}'
    + '@media print{#kstamp{display:none}}';
  var s = document.createElement('style'); s.textContent = css;
  var d = document.createElement('div'); d.id = 'kstamp'; d.setAttribute('role', 'status');
  d.innerHTML = '<b>調整中</b><span>いまは見なくて大丈夫です</span>';
  document.head.appendChild(s); document.body.appendChild(d);
})();
