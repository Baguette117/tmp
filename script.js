const announcement=document.querySelector('.announcement');
document.getElementById('closeAnnouncement').addEventListener('click',()=>announcement.remove());

let cartCount=0;
const toast=document.getElementById('toast');
document.querySelectorAll('.quick-add').forEach(button=>{
  button.addEventListener('click',()=>{
    cartCount++;
    document.getElementById('cartCount').textContent=cartCount;
    toast.textContent=`${button.closest('.product-card').dataset.name} added to your bag`;
    toast.classList.add('show');
    setTimeout(()=>toast.classList.remove('show'),2200);
  });
});

document.querySelectorAll('.wishlist').forEach(button=>{
  button.addEventListener('click',()=>{
    button.classList.toggle('active');
    button.textContent=button.classList.contains('active')?'♥':'♡';
  });
});

const searchOverlay=document.getElementById('searchOverlay');
document.querySelector('.search-button').addEventListener('click',()=>{
  searchOverlay.classList.add('open');searchOverlay.setAttribute('aria-hidden','false');
  document.getElementById('searchInput').focus();
});
document.getElementById('closeSearch').addEventListener('click',()=>{
  searchOverlay.classList.remove('open');searchOverlay.setAttribute('aria-hidden','true');
});
searchOverlay.addEventListener('click',e=>{if(e.target===searchOverlay)e.target.classList.remove('open')});

document.getElementById('newsletterForm').addEventListener('submit',e=>{
  e.preventDefault();
  const input=document.getElementById('email');
  toast.textContent='Welcome to Vela';toast.classList.add('show');
  input.value='';setTimeout(()=>toast.classList.remove('show'),2200);
});

const grid=document.getElementById('productGrid');
document.getElementById('nextProducts').addEventListener('click',()=>grid.scrollBy({left:260,behavior:'smooth'}));
document.getElementById('prevProducts').addEventListener('click',()=>grid.scrollBy({left:-260,behavior:'smooth'}));
