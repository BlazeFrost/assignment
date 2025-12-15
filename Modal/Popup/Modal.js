function openModal(type = 'default'){
const modal = document.getElementById('modalOverlay');
const title = document.getElementById('modalTitle');
const body = document.getElementById('modalBody');
    switch(type){
        case 'success':
            title.textContent='✅ Thành công!';
            body.textContent= 'Thao tác của bạn đã được thực hiện thành công.';
            break;
        case 'Error':
            title.textContent='❌ Có lỗi xảy ra!';
            body.textContent= 'Đã có lỗi trong quá trình xử lý. Vui lòng thử lại.';
            break;
        case 'primary':
            title.textContent='📢 Thông báo';
            body.textContent= 'Đây là nội dung của modal. Bạn có thể click ra ngoài hoặc nhấn ESC để đóng.';
            break;
    }

    modal.classList.add('show');
    document.body.style.overflow='hidden';
}

function closeModal(event){
    if(event && event.target !== event.currentTarget) return;
    const modal=document.getElementById('modalOverlay');
    modal.classList.remove('show');
    document.body.style.overflow='';
}

document.addEventListener('keydown', function(e){
    if(e.key === 'Escape'){
        closeModal();
    }
});