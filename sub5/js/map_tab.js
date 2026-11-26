// 초기 설정
// $('.map_content').hide();
// $('.map_content').eq(0).show();
$('.tabs li a').eq(0).addClass('active');

function map2_hide(){
    $('.map_content:eq(1)').hide();
}
setTimeout(map2_hide , 1000);

// 탭 클릭
$('.tabs li a').click(function(e){

    e.preventDefault();

    var index = $(this).parent().index();

    // 탭
    $('.tabs li a').removeClass('active');
    $(this).addClass('active');

    // 내용
    $('.map_content').hide();
    $('.map_content').eq(index).show();

});