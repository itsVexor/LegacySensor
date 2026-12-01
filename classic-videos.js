"use strict";
const localVideoPreview = location.protocol === 'file:';
const videoNote = document.querySelector('#classicVideoNote');
if (localVideoPreview && videoNote) videoNote.hidden = false;
document.querySelectorAll('.classic-video-play img').forEach(img => {
  const fallback = () => {if (img.dataset.fallback && img.src !== img.dataset.fallback) img.src = img.dataset.fallback;};
  img.addEventListener('error', fallback);
  if (img.complete && !img.naturalWidth) fallback();
});
document.querySelectorAll('.classic-video-play').forEach(button => {
  button.addEventListener('click', () => {
    if (localVideoPreview) {
      if (videoNote) {videoNote.hidden = false;videoNote.scrollIntoView({block:'nearest'});}
      return;
    }
    const id = button.dataset.video;
    if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return;
    // Stop another embedded video before starting this one.
    document.querySelectorAll('.classic-video-media iframe').forEach(frame => {
      const previousButton = frame._previewButton;
      if (previousButton) frame.replaceWith(previousButton);
    });
    const frame = document.createElement('iframe');
    frame.title = button.getAttribute('aria-label');
    frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame._previewButton = button;
    frame.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0&playsinline=1';
    button.replaceWith(frame);
  });
});
