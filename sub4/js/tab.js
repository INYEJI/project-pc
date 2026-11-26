$('.financial_content').hide();
$('.financial_content').eq(0).show();

$('.tab a').click(function(e){
    e.preventDefault();

    var index = $(this).index('.tab a');

    $('.financial_content').hide();
    $('.financial_content').eq(index).fadeIn('slow');

    $('.tab a').removeClass('active');
    $(this).addClass('active');
});