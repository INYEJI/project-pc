// (1) 변수
var imageCount = $('.gallery ul li').length;
var cnt = 1;
var current = document.querySelector('.current');
var total = document.querySelector('.total');
var progressBar = document.querySelector('.progress_bar');
var timeonoff = setInterval(moveg, 5000);

// (2) 초기 설정
total.textContent = imageCount;

$('.gallery li').hide();
$('.gallery .link1').fadeIn('slow');

current.textContent = cnt;
progressBar.style.width = (cnt / imageCount * 100) + '%';

// 숫자와 진행바 변경
function updateControl() {
    current.textContent = cnt;
    progressBar.style.width = (cnt / imageCount * 100) + '%';
}

// (3) 자동 슬라이드
function moveg() {
    cnt++;

    if (cnt > imageCount) {
        cnt = 1;
    }

    $('.gallery li').fadeOut('slow');
    $('.gallery .link' + cnt).fadeIn('slow');

    updateControl();
}

// (4) 왼쪽·오른쪽 버튼
$('.visual .btn').click(function () {
    clearInterval(timeonoff);

    if ($(this).is('.btnRight')) {
        cnt++;

        if (cnt > imageCount) {
            cnt = 1;
        }
    } else {
        cnt--;

        if (cnt < 1) {
            cnt = imageCount;
        }
    }

    $('.gallery li').fadeOut('slow');
    $('.gallery .link' + cnt).fadeIn('slow');

    updateControl();

    timeonoff = setInterval(moveg, 5000);
});