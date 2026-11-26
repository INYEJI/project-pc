let counted = false;

$(window).on('scroll', function () {

    let countTop = $('.count').offset().top;

    let triggerPoint =
        $(window).scrollTop() + ($(window).height() * 0.8);

    if (triggerPoint >= countTop && !counted) {

        counted = true;

        $({ count: 0 }).animate(
            { count: 2000 },
            {
                duration: 2000,

                step: function () {
                    $('.count').text(Math.floor(this.count));
                },

                complete: function () {
                    $('.count').text('2000');
                }
            }
        );
    }
});