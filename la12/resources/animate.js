$(document).ready(function () {



    $('#fireworks').click(function () {
        $('h2').fadeOut();
        $('.purple').animate({
            height: '0px',
            width: '0px',
            top: '300px',
            left: '460px'
        }, function () {
            $(this).show();
        });

        $('.green').animate({
            height: '0px',
            width: '0px',
            top: '300px',
            left: '460px'
        }, function () {
            $(this).show();
        });

        $('.red').animate({
            height: '0px',
            width: '0px',
            top: '300px',
            left: '460px'
        }, function () {
            $(this).show();
        });


        $('.purple').animate({
            height: '640px',
            width: '640px',
            top: '15px',
            left: '150px'
        }, 600, 'linear', function () {
            $(this).hide();
        });

        $('.green').delay(560).animate({
            height: '640px',
            width: '640px',
            top: '15px',
            left: '150px'
        }, 600, 'linear', function () {
            $(this).hide();
        });

        $('.red').delay(1100).animate({
            height: '640px',
            width: '640px',
            top: '15px',
            left: '150px'
        }, 600, 'linear', function () {
            $(this).fadeOut(3000);
        });


        $('h2').delay(5000).fadeIn();

    });
})