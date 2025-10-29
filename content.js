function replaceThumbnailURLs() {
  const imgs = document.querySelectorAll('img');
  imgs.forEach(img => {
    if (img.src.includes('https://i.ytimg.com/')) {
      img.src = img.src.replace('https://i.ytimg.com/', 'https://i3.ytimg.com/');
    }
  });
}


replaceThumbnailURLs();

const observer = new MutationObserver(() => replaceThumbnailURLs());
observer.observe(document.body, { childList: true, subtree: true });
