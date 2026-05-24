const btnYes = document.getElementById('btn-yes');
const btnNo = document.getElementById('btn-no');
const heart = document.getElementById('heart');
const loveText = document.getElementById('love-text');

// Xử lý khi chọn YES
btnYes.addEventListener('click', () => {
    // Dừng hiệu ứng đập, giữ nguyên kích thước lớn nhẹ
    heart.classList.remove('beating');
    heart.style.transform = "rotate(-45deg) scale(1.3)";
    heart.style.backgroundColor = "#ff1a43";
    
    // Hiện chữ I Love U
    loveText.classList.add('show');
    
    // Làm mờ nút No đi cho bớt vô duyên
    btnNo.style.opacity = "0.2";
    btnNo.style.pointerEvents = "none";
});

// Xử lý khi chọn NO
btnNo.addEventListener('click', () => {
    // Dừng hiệu ứng đập và kích hoạt hiệu ứng vỡ nát
    heart.classList.remove('beating');
    heart.classList.add('broken');
    
    // Ẩn chữ đi nếu lỡ bấm Yes trước đó
    loveText.classList.remove('show');
    
    // Vô hiệu hóa nút để tránh bấm lại
    btnNo.style.pointerEvents = "none";
    btnYes.style.pointerEvents = "none";
});