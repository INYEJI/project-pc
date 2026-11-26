//(1) 년도 메뉴 클릭 시 해당 섹션으로 부드럽게 이동
$('.subNav a').click(function(e){
    e.preventDefault();

    var value = 0;

    if($(this).hasClass('link1')){
        value = $('#content .sec1 > ul > li:eq(0)').offset().top;

    }else if($(this).hasClass('link2')){
        value = $('#content .sec2 > ul > li:eq(0)').offset().top;
    }

    var navHeight = $('.navBox').outerHeight();

    $('html, body').stop().animate({
        scrollTop: value - navHeight
    }, 1000);
});


// (2) 년도 메뉴의 스티키 기능
var smh2 = $('.navBox').offset().top;

$(window).on('scroll', function(){

    var scroll = $(window).scrollTop();

    if(scroll > smh2){ 
        $('.navBox').addClass('navOn');
    }else{
        $('.navBox').removeClass('navOn');
    }

});