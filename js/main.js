// Open gallery images in a lightbox.
baguetteBox.run('.wp-block-gallery');

// Keep the YouTube player in proportion on narrow screens (from Twenty Twenty-One).
function resizeEmbeds() {
  document.querySelectorAll('iframe[width][height]').forEach(function (iframe) {
    var ratio = iframe.width / iframe.height;
    var parentWidth = parseFloat(getComputedStyle(iframe.parentElement).width);
    iframe.style.maxWidth = '100%';
    iframe.style.maxHeight = Math.round(parentWidth / ratio) + 'px';
  });
}
resizeEmbeds();
window.addEventListener('resize', resizeEmbeds);
