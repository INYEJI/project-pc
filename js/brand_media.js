// 이미지 클릭
$('.media img').click(function(){

    // ★ video_area에만 iframe 넣기
    $('.video_area').html(
        '<iframe src="https://www.youtube.com/embed/bykfLHyGcNc?si=mviKHX93u3k8VVwC"' +
        'title="브랜드 영상" ' +
        'allow="autoplay; encrypted-media" ' +
        'allowfullscreen></iframe>'
    );

    // 모달 열기
    $('.video_modal').fadeIn();

});


// 모달 닫기
function closeVideoModal(){

    $('.video_modal').fadeOut(function(){
        $('.video_area').empty();
    });

}


// X 버튼
$('.modal_close').click(function(){
    closeVideoModal();
});


// 바깥 영역
$('.video_modal').click(function(e){

    if($(e.target).is('.video_modal')){
        closeVideoModal();
    }

});