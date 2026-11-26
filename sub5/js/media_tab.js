// 초기설정
$('.media_tab li a').eq(0).addClass('active');
$('.media_content').hide();
$('.media_content').eq(0).show();

$('.media_tab li a').click(function(e){
    e.preventDefault();

    var index = $(this).parent().index();

    //클래스
    $('.media_tab li a').removeClass('active');
    $(this).addClass('active');

    //내용
    $('.media_content').hide();
    $('.media_content').eq(index).show();
});
