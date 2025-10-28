'use strict'
{
    $(function () {
        $('.slider').slick({
            infinity: true,
            speed: 7000,
            slidesToShow: 1,
            autoplay: true,
            autoplaySpeed: 0,
            centerMode: true,
            cssEase: "linear",
            pauseOnHover: false,
            pauseOnFocus: false,
            variableWidth: true,
            arrows: false,
            //    responsive: [
            //        {
            //            breakpoint: 769, //768以下のブラウザサイズ
            //            settings: {
            //                slidesToShow: 1,
            //            }
            //        },
            //    ],
        });

        $('.nav-open-btn').on('click', function () {
            $('.sidebar').fadeIn();
            $('.nav-open-btn').hide();
            $('.nav-close-btn').show();
        });
        $('.nav-close-btn').on('click', function () {
            $('.sidebar').fadeOut();
            $('.nav-close-btn').hide();
            $('.nav-open-btn').show();
        });
    });
}