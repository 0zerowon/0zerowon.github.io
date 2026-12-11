$(document).ready(function () {
    let slider = $('[data-role="slider"]');
    let container = slider.find('.container');
    let items = container.find('.item');
    let count = items.length;
    let currentPage = 0;
    let changePage = function () {
        container.animate({ left: -currentPage * 100 + "%" }, 500);
        $('#previous').prop('disabled', currentPage === 0);
        $('#next').prop('disabled', currentPage === count - 1);
    };

    $('#previous').click(function () {
        if (currentPage > 0) {
            currentPage = currentPage - 1;
            changePage();
        }
    });

    $('#next').click(function () {
        if (currentPage < count - 1) {
            currentPage = currentPage + 1;
            changePage();
        }
    });

    $('#hideInactive').change(function () {
        let cells = $('#thisWeek td.ended, #thisWeek td.cancelled');
        if ($(this).prop('checked')) {
            cells.css({ backgroundColor: 'white' }).find('span').css({ display: 'none' });
        } else {
            cells.css({ backgroundColor: '' }).find('span').css({ display: '' });
        }
    });
});
