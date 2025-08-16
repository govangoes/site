
// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.site-nav');
if (toggle){
  toggle.addEventListener('click', ()=>{
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}

// Discount wheel
function setupWheel(){
  const wheel = document.querySelector('.wheel');
  const resultEl = document.querySelector('#wheel-result');
  const spinBtn = document.querySelector('#spin-btn');
  if(!wheel || !spinBtn || !resultEl) return;

  const options = [
    {label:'10% OFF', code:'SUN10'},
    {label:'15% OFF', code:'GOLD15'},
    {label:'Free Shipping', code:'SHIPFREE'},
    {label:'Mystery Track', code:'MYSTERY'},
    {label:'20% OFF', code:'GHOST20'},
    {label:'Buy 1 Get 1 50%', code:'B1G150'}
  ];

  // Create colored slices
  const colors = ['#FFD700','#B722FF','#F6C700','#FF80B5','#3ABEFF','#FFD700'];
  const frag = document.createDocumentFragment();
  const n = options.length;
  for (let i=0;i<n;i++){
    const angle = 360/n;
    const rotate = i*angle;
    const slice = document.createElement('div');
    slice.className='slice';
    slice.style.setProperty('transform', `rotate(${rotate}deg)`);
    slice.style.setProperty('background', `conic-gradient(${colors[i%colors.length]} 0 360deg)`);
    slice.style.setProperty('clip-path', `polygon(50% 50%, 0% 0%, 100% 0%)`);
    slice.style.setProperty('transform-origin','50% 50%');
    const span = document.createElement('span');
    span.textContent = options[i].label;
    span.style.setProperty('--t', `${-rotate}deg`);
    slice.appendChild(span);
    frag.appendChild(slice);
  }
  wheel.appendChild(frag);

  let spinning = false;
  spinBtn.addEventListener('click', ()=>{
    if (spinning) return;
    spinning = true;
    const nspins = 3 + Math.floor(Math.random()*3);
    const idx = Math.floor(Math.random()*n);
    const angle = 360/n;
    const stopAt = (360 - (idx*angle + angle/2)); // align pointer at top
    const total = nspins*360 + stopAt;
    wheel.style.transition = 'transform 3.2s cubic-bezier(.17,.67,.22,1)';
    wheel.style.transform = `rotate(${total}deg)`;
    setTimeout(()=>{
      spinning = false;
      resultEl.innerHTML = `You got <strong>${options[idx].label}</strong> — code: <kbd>${options[idx].code}</kbd>`;
      wheel.style.transition = 'none';
      wheel.style.transform = `rotate(${stopAt}deg)`; // lock in place
    }, 3300);
  });
}
document.addEventListener('DOMContentLoaded', setupWheel);
