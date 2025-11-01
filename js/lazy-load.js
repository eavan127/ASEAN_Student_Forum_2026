/* ================================================
   Lazy Loading for Images
   Performance optimization with Intersection Observer
   ================================================ */

class LazyLoader {
  constructor() {
    this.images = [];
    this.init();
  }
  
  init() {
    // Get all images with data-src attribute
    this.images = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
      this.lazyLoadWithObserver();
    } else {
      // Fallback for older browsers
      this.lazyLoadFallback();
    }
  }
  
  lazyLoadWithObserver() {
    const imageObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            this.loadImage(img);
            observer.unobserve(img);
          }
        });
      },
      {
        rootMargin: '50px 0px',
        threshold: 0.01
      }
    );
    
    this.images.forEach(img => {
      imageObserver.observe(img);
    });
  }
  
  lazyLoadFallback() {
    this.images.forEach(img => {
      this.loadImage(img);
    });
  }
  
  loadImage(img) {
    const src = img.getAttribute('data-src');
    if (!src) return;
    
    // Create a new image to preload
    const tempImg = new Image();
    
    tempImg.onload = () => {
      img.src = src;
      img.classList.add('loaded');
      img.removeAttribute('data-src');
    };
    
    tempImg.onerror = () => {
      console.error('Failed to load image:', src);
      img.classList.add('error');
    };
    
    tempImg.src = src;
  }
}

// Auto-initialize
document.addEventListener('DOMContentLoaded', () => {
  new LazyLoader();
});

// Re-initialize when new images are added dynamically
function reinitializeLazyLoad() {
  new LazyLoader();
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { LazyLoader, reinitializeLazyLoad };
}
