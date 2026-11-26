// ==============================
// 모달 열기
// ==============================
$('.contact_open').click(function(e){
    e.preventDefault();

    var url = $(this).attr('href');

    $('.contact_modal iframe').attr('src', url);
    $('.contact_modal').fadeIn();

    $('body').css('overflow', 'hidden');
});


// ==============================
// 모달 닫기 함수
// ==============================
function closeContactModal(){

    $('.contact_modal').fadeOut();
    $('.contact_modal iframe').attr('src', '');

    $('body').css('overflow', 'auto');
}


// ==============================
// 모달 바깥 클릭 → 닫기
// ==============================
$('.contact_modal').click(function(e){

    if(e.target === this){
        closeContactModal();
    }

});