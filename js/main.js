$(function () {
    // Modal
    $('.question__form').on('submit', function (event) {
        event.preventDefault();

        let formData = $(this).serialize();

        $.ajax({
            type: 'POST',
            url: 'send.php',
            data: formData,
            success: function (response) {
                $('#modalResultContent').html(response);
                $('#questionModal').modal('show');
            },
            error: function () {
                $('#modalResultContent').html('Произошла ошибка при отправке сообщения.');
                $('#questionModal').modal('show');
            }
        });
    });
    // Burger
    $('.header__burger').click(function () {
        $('.burger-menu').addClass('active');
        $('body').toggleClass('no-scroll');
    });

    $('.burger-menu__close').click(function () {
        $('.burger-menu').removeClass('active');
        $('body').removeClass('no-scroll');
    });


    $(window).resize(function () {
        if ($(window).width() > 768) {
            $('.burger-menu').removeAttr('style');
            $('.header__burger').removeClass('active');
        }
    });
});