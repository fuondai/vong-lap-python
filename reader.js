'use strict';
const menu = document.querySelector('#menu');
document.addEventListener('click', e => {
  if (!menu.contains(e.target) || e.target.closest('a')) menu.open=false;
});
document.addEventListener('keydown', e => {
  if(e.key==='Escape' && menu.open) {
    menu.open=false;
    menu.querySelector('summary').focus();
  }
});
const sections = [...document.querySelectorAll('.desktopToc a')].map(link=>[link,document.querySelector(link.hash)]);
const progress=document.querySelector('#progress');
let previous=null;
function track() {
  const max=document.documentElement.scrollHeight-innerHeight;
  progress.style.width=Math.min(100,Math.max(0,100*scrollY/Math.max(1,max)))+'%';
  let active=null;
  for(const [link,section] of sections) if(section.getBoundingClientRect().top < 160 || scrollY>=max-4) active=link;
  if(active===previous)return;
  if(previous)previous.removeAttribute('aria-current');
  if(active)active.setAttribute('aria-current','location');
  previous=active;
}
window.addEventListener('scroll',track,{passive:true});
window.addEventListener('resize',track);
window.addEventListener('load',track);
track();
for (const btn of document.querySelectorAll('.copy')) {
  const code = btn.closest('.snippet').querySelector('code');
  btn.hidden=false;
  btn.addEventListener('click',async()=>{
    try {
      await navigator.clipboard.writeText(code.textContent);
      btn.textContent='Đã sao chép ✓';
    } catch {
      const selection=window.getSelection();
      const range=document.createRange();
      range.selectNodeContents(code);
      selection.removeAllRanges();
      selection.addRange(range);
      btn.textContent='Đã chọn mã';
    }
    setTimeout(()=>btn.textContent='Sao chép mã',2000);
  });
}
const demo=document.querySelector('#demo');
const next=demo.querySelector('button');
const msg=demo.querySelector('p');
const firstMessage=msg.textContent;
const stones=demo.querySelectorAll('b');
let i=0;
demo.hidden=false;
document.querySelector('.actions .textlink').href='#demo';
next.onclick=()=>{
  i=(i+1)%5;
  stones.forEach((stone,index)=>stone.className=index!==i-1?'':i===4?'stop':'active');
  if(!i) msg.textContent=firstMessage;
  else if(i<4) msg.textContent=i+' ≤ 3 là đúng. Máy in '+i+' rồi tăng i lên '+(i+1)+'.';
  else msg.textContent='4 ≤ 3 là sai. Máy dừng lặp, in “Xong!” và kết thúc. Em đã kiểm tra 4 lần để in 3 số.';
  next.textContent=i===4?'Thử lại từ đầu':i?'Kiểm tra lần tiếp theo':'Kiểm tra i ≤ 3';
};
