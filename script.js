const donationForm=document.getElementById('donationForm');
let meals=12840;
donationForm.addEventListener('submit',e=>{
 e.preventDefault();
 const q=Number(document.getElementById('quantity').value);
 meals+=q;
 document.getElementById('meals').textContent=meals.toLocaleString();
 document.getElementById('impactMeals').textContent=meals.toLocaleString();
 document.getElementById('formMsg').textContent=`✓ Donation published! ${q} meals are now visible to nearby recipients.`;
 donationForm.reset();
 showToast('Donation successfully published');
});
function claimFood(q){
 meals+=q;
 document.getElementById('meals').textContent=meals.toLocaleString();
 document.getElementById('impactMeals').textContent=meals.toLocaleString();
 showToast(`✓ Pickup request sent for ${q} meals`);
}
function filterFood(){
 const term=document.getElementById('search').value.toLowerCase();
 document.querySelectorAll('.food-card').forEach(card=>{
   card.style.display=card.dataset.text.includes(term)?'block':'none';
 });
}
function showToast(msg){
 const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');
 setTimeout(()=>t.classList.remove('show'),2500);
}
function toggleMenu(){
 const n=document.querySelector('.navlinks');
 n.style.display=n.style.display==='flex'?'none':'flex';
 n.style.flexDirection='column';n.style.position='absolute';n.style.right='20px';n.style.top='70px';
 n.style.background='#fff';n.style.padding='18px';n.style.borderRadius='12px';n.style.boxShadow='0 10px 30px #0002';
}
