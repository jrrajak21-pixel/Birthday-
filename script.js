function show(id){
 document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
 document.getElementById(id).classList.add('active');
}
function start(){
 show('s2');
 const sky=document.getElementById('sky');
 sky.innerHTML='';
 for(let i=0;i<15;i++){
  const g=document.createElement('img');
  g.src='gift.png';
  g.style.left=Math.random()*90+'%';
  sky.appendChild(g);
 }
 setTimeout(()=>show('s3'),3500);
}
function family(){show('s4');}
