
// ── NAV SCROLL ───────────────────────────────────────────────
window.addEventListener('scroll',()=>{
  document.getElementById('nav').classList.toggle('scrolled',window.scrollY>40);
});

// ── HAMBURGER ────────────────────────────────────────────────
function toggleMenu(){
  document.getElementById('nav-links').classList.toggle('open');
}

// ── BLOCKCHAIN NODE CANVAS ───────────────────────────────────
(function(){
  const canvas=document.getElementById('hero-canvas');
  const ctx=canvas.getContext('2d');
  let W,H,nodes=[];
  const COUNT=55;

  function resize(){W=canvas.width=canvas.offsetWidth;H=canvas.height=canvas.offsetHeight}
  resize();
  window.addEventListener('resize',()=>{resize();init()});

  function init(){
    nodes=[];
    for(let i=0;i<COUNT;i++){
      nodes.push({
        x:Math.random()*W, y:Math.random()*H,
        vx:(Math.random()-.5)*.4, vy:(Math.random()-.5)*.4,
        r:Math.random()*2.5+1.5,
        pulse:Math.random()*Math.PI*2,
        type:Math.random()<.15?'validator':'node'
      });
    }
  }
  init();

  let mouse={x:-999,y:-999};
  canvas.addEventListener('mousemove',e=>{
    const r=canvas.getBoundingClientRect();
    mouse.x=e.clientX-r.left; mouse.y=e.clientY-r.top;
  });

  function draw(){
    ctx.clearRect(0,0,W,H);
    const t=Date.now()*.001;

    // connections
    for(let i=0;i<nodes.length;i++){
      for(let j=i+1;j<nodes.length;j++){
        const dx=nodes[i].x-nodes[j].x, dy=nodes[i].y-nodes[j].y;
        const d=Math.sqrt(dx*dx+dy*dy);
        if(d<140){
          const alpha=(1-d/140)*.35;
          const grad=ctx.createLinearGradient(nodes[i].x,nodes[i].y,nodes[j].x,nodes[j].y);
          grad.addColorStop(0,`rgba(0,255,178,${alpha})`);
          grad.addColorStop(1,`rgba(124,58,237,${alpha})`);
          ctx.strokeStyle=grad;
          ctx.lineWidth=.7;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x,nodes[i].y);
          ctx.lineTo(nodes[j].x,nodes[j].y);
          ctx.stroke();
        }
      }
    }

    // nodes
    nodes.forEach(n=>{
      n.pulse+=.025;
      const glowSize=n.r+(Math.sin(n.pulse)*.8);

      // mouse repel
      const mdx=n.x-mouse.x, mdy=n.y-mouse.y;
      const md=Math.sqrt(mdx*mdx+mdy*mdy);
      if(md<80){n.vx+=mdx/md*.06;n.vy+=mdy/md*.06;}

      n.x+=n.vx; n.y+=n.vy;
      if(n.x<0||n.x>W)n.vx*=-1;
      if(n.y<0||n.y>H)n.vy*=-1;

      if(n.type==='validator'){
        // glowing validator
        const g=ctx.createRadialGradient(n.x,n.y,0,n.x,n.y,glowSize*5);
        g.addColorStop(0,'rgba(0,255,178,0.4)');
        g.addColorStop(1,'rgba(0,255,178,0)');
        ctx.beginPath();ctx.arc(n.x,n.y,glowSize*5,0,Math.PI*2);
        ctx.fillStyle=g;ctx.fill();
        ctx.beginPath();ctx.arc(n.x,n.y,glowSize,0,Math.PI*2);
        ctx.fillStyle='#00FFB2';ctx.fill();
      } else {
        ctx.beginPath();ctx.arc(n.x,n.y,glowSize,0,Math.PI*2);
        ctx.fillStyle=`rgba(124,58,237,${.5+Math.sin(n.pulse)*.2})`;ctx.fill();
      }
    });

    requestAnimationFrame(draw);
  }
  draw();
})();

// ── FADE-IN ON SCROLL ────────────────────────────────────────
const observer=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')});
},{threshold:.12});
document.querySelectorAll('.fade-in').forEach(el=>observer.observe(el));

// ── FORM SUBMIT ──────────────────────────────────────────────
function handleSubmit(btn){
  btn.textContent='✓ Message Sent!';
  btn.style.background='linear-gradient(135deg,#00FFB2,#00D4FF)';
  setTimeout(()=>{btn.textContent='Send Message →';btn.style.background=''},3000);
}

// ── SMOOTH ACTIVE NAV ────────────────────────────────────────
const sections=document.querySelectorAll('section[id]');
const navLinks=document.querySelectorAll('.nav-links a');
window.addEventListener('scroll',()=>{
  let cur='';
  sections.forEach(s=>{if(window.scrollY>=s.offsetTop-120)cur=s.id});
  navLinks.forEach(a=>{
    a.style.color=a.getAttribute('href')==='#'+cur?'var(--mint)':'';
  });
});
