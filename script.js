// Biến lưu vị trí slide hiện tại
let slideIndex = 1;

// Gọi hàm hiển thị slide đầu tiên khi load trang
showSlides(slideIndex);

// Hàm chuyển slide khi bấm nút mũi tên
function plusSlides(n) {
    showSlides(slideIndex += n); // cộng/trừ vị trí slide
}

// Hàm chuyển slide khi bấm vào dấu chấm
function currentSlide(n) {
    showSlides(slideIndex = n); // nhảy tới slide tương ứng
}

// Hàm xử lý hiển thị slideshow
function showSlides(n) {
    let i;
    let slides = document.getElementsByClassName("mySlides"); // lấy tất cả slide
    let dots = document.getElementsByClassName("dot");       // lấy tất cả dấu chấm

    // Nếu vượt quá số slide thì quay về slide đầu
    if (n > slides.length) { 
        slideIndex = 1;
    }

    // Nếu nhỏ hơn 1 thì quay về slide cuối
    if (n < 1) { 
        slideIndex = slides.length;
    }

    // Ẩn tất cả các slide
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    // Xóa trạng thái active của tất cả dấu chấm
    for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active", "");
    }

    // Hiển thị slide hiện tại
    slides[slideIndex - 1].style.display = "block";

    // Đánh dấu active cho dấu chấm tương ứng
    dots[slideIndex - 1].className += " active";
}
