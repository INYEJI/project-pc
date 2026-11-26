var videoData = {
    at: [
        'bykfLHyGcNc?si=O5Sn5FahQDGrQt6h',
        'WJ4fj9zN1v4?si=Vexyt3T-8oqJebYN',
        'ByfkEwokisc?si=-UPm4SKuvUL3NADd',
        'KrZrAxIpJKM?si=xgfDgsLKl4W9tW8c'
    ],

    rb: [
        'jLW9_VSHI7g?si=gDHOzbbCxJNVIEzl',
        'VL4x9fVCLl0?si=re79wwjRInUDMzjm',
        'Op-DQ60r4fc?si=PbxRaZrVoqXLfcIl',
        '-3WVfPKJI0g?si=TjumlxJGvlHWbtCJ'
    ],

    zr: [
        'pmBnR8TkD7Y?si=mcAbGJqpRi_CBlfb',
        'wLMFP9njQa4?si=-2YEE_ia1W-M5cP9',
        'Me6S4pQi5G0?si=rbASsvvahnnxMmXg',
        'WAM7j0b4G0s?si=NDrCvYADOPn3AU5l'
    ],

    db: [
        'G3cQ_XdxyYU?si=8vsE5IxOKyyMaX_o',
        'NH35lia627A?si=HStnZHprd3GEq0Hn',
        'u8Hlx-HXvTA?si=Md_WfJmxTTzxBTGk',
        '-ewE_inSYeY?si=_drU7ytKy51UuloE'
    ]
};
 
// 이미지 클릭
$('.media_content img').click(function(){

    // 클릭한 이미지의 번호
    var index = $(this).data('index');

    // 클릭한 이미지의 브랜드
    var brand = $(this).closest('.media_content').data('brand');

    // 영상 ID 가져오기
    var videoId = videoData[brand][index];


    // ★ video_area에만 iframe 넣기
    $('.video_area').html(
        '<iframe src="https://www.youtube.com/embed/' + videoId + '?autoplay=1" ' +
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