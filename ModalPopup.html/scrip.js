
const modal = document.getElementById('modal');
const openBtn = document.getElementById('openModal'); 
const closeBtn = document.getElementById('closeModal');
const overlay = document.getElementById('overlay');


function showModal() {
    overlay.style.display = 'flex';
    
    setTimeout(() => {
        modal.classList.add('show');
    }, 10);
}

function hideModal() {
    modal.classList.remove('show'); 
   
    setTimeout(() => {
        overlay.style.display = 'none';
    }, 300);
}


openBtn.addEventListener('click', showModal);

closeBtn.addEventListener('click', hideModal);

overlay.addEventListener('click', (event) => {
    
    if (event.target === overlay) {
        hideModal();
    }
});

const cancelBtn = modal.querySelector('.btn-cancel');
cancelBtn.addEventListener('click', hideModal);