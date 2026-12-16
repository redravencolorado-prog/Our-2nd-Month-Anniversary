
const envelope=document.getElementById('envelope');
const letter=document.getElementById('letter-section');
let opened=false;

envelope.addEventListener('click',()=>{
 if(opened)return;
 opened=true;

 envelope.classList.add('open');

 document.getElementById('hint').textContent=
 'A little letter, just for you ♡';

 // Let the envelope open and the little letter slide upward first.
 setTimeout(()=>{
  letter.style.display='block';

  // Wait for the browser to apply the hidden starting position,
  // then smoothly reveal the full letter.
  requestAnimationFrame(()=>{
   requestAnimationFrame(()=>{
    letter.classList.add('visible');
    letter.scrollIntoView({behavior:'smooth',block:'start'});
   });
  });
 },650);
});

const symbols=['✿','♡','❀'];

for(let i=0;i<14;i++){
 const p=document.createElement('span');
 p.className='petal';
 p.textContent=symbols[i%3];
 p.style.left=Math.random()*100+'vw';
 p.style.animationDuration=15+Math.random()*18+'s';
 p.style.animationDelay=-Math.random()*20+'s';
 p.style.fontSize=12+Math.random()*12+'px';
 document.body.appendChild(p);
}
