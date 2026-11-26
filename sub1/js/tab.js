// 초기 설정
$('.history').hide();
$('.history').eq(0).show();
$('.tabs li a').eq(0).addClass('active');


// 클릭 시
$('.tabs li a').click(function(e){

    e.preventDefault();

    var index = $(this).parent().index();

    // 탭
    $('.tabs li a').removeClass('active');
    $(this).addClass('active');

    // 내용
    $('.history').hide();
    $('.history').eq(index).show();

});

// 탭 모드