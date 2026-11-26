// 모달 열기
$('.modal_open').click(function () {
    $(this).siblings('.modal').addClass('active');
    $('body').addClass('modal_opened');
});

$('.modal').click(function(e){
    if(e.target === this){
        $(this).fadeOut();
        $('body').removeClass('modal_opened');
    }
});

// 모달 닫기
$('.modal_close').click(function () {
    $(this).closest('.modal').removeClass('active');
    $('body').removeClass('modal_opened');
});