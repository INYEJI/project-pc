//(1) 일반코드
	$('.select .arrow').toggle(function () { // 홀수 번째 클릭
    $(this).siblings('.aList').slideDown(500);

    $(this).children('span').html(
        '<i class="fa-solid fa-minus"></i>'
    );

    $(this).addClass('active');
    $(this).parent('.select').addClass('active');
    $(this).siblings('.aList').addClass('active');

}, function () { // 짝수 번째 클릭
    $(this).siblings('.aList').slideUp(500);

    $(this).children('span').html(
        '<i class="fa-solid fa-plus"></i>'
    );

    $(this).removeClass('active');
    $(this).parent('.select').removeClass('active');
    $(this).siblings('.aList').removeClass('active');
});

//(2)tab키 처리
	$('.select .arrow').on('focus', function () {    //arrow <a>태그가 포커스를 받으면    
		$(this).siblings('.aList').slideDown(500);

		$(this).children('span').html(
			'<i class="fa-solid fa-minus"></i>'
		);

		$(this).addClass('active');
		$(this).parent('.select').addClass('active');
		$(this).siblings('.aList').addClass('active');
	});
	$('.select .aList li:last a').on('blur', function () { 
		$(this).siblings('.aList').slideUp(500);

		$(this).children('span').html(
			'<i class="fa-solid fa-plus"></i>'
		);

		$(this).removeClass('active');
		$(this).parent('.select').removeClass('active');
		$(this).siblings('.aList').removeClass('active');
	});
 

