$(document).ready(function () {
    // Set current year in footer copyright
    $('#currentYear').text(new Date().getFullYear());

    // Lightbox elements
    var $lightbox = $('#lightboxOverlay');
    var $lightboxImg = $('#lightboxImg');
    var $lightboxCaption = $('#lightboxCaption');

    // Open lightbox when a gallery item is clicked
    $('a[data-lightbox="gallery"]').on('click', function (e) {
        e.preventDefault();
        var imgSrc = $(this).attr('href');
        var caption = $(this).data('title') || '';
        $lightboxImg.attr('src', imgSrc);
        $lightboxCaption.text(caption);
        $lightbox.addClass('active');
    });

    // Close lightbox on overlay or close button click
    $('#lightboxClose, #lightboxOverlay').on('click', function (e) {
        if (e.target === this) {
            $lightbox.removeClass('active');
            $lightboxImg.attr('src', ''); // clear image to stop loading
        }
    });

    // Prevent lightbox from closing when clicking on the image itself
    $lightboxImg.on('click', function (e) {
        e.stopPropagation();
    });
});