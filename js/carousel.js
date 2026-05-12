$(function () {
    $('.review__main').slick({
        dots: true,
        prevArrow: '<i class= "fa-solid fa-angle-left" >',
        nextArrow: '<i class= "fa-solid fa-angle-right" >',
        dotsClass: 'review__nav',
        responsive: [
            {
                breakpoint: 576,
                settings: {
                    arrows: false
                }
            }
        ]
    });
});