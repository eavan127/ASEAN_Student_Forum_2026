/* ================================================
   Live Participant Counter
   Auto-updates hourly and redirects on click
   ================================================ */

class ParticipantCounter {
  constructor(elementId, registrationUrl) {
    this.element = document.getElementById(elementId);
    this.registrationUrl = registrationUrl || '#register';
    this.baseCount = 1250; // Manual base count
    this.currentCount = this.baseCount;
    this.updateInterval = 60 * 60 * 1000; // 1 hour in milliseconds
    
    this.init();
  }
  
  init() {
    if (!this.element) return;
    
    // Load saved count from localStorage or calculate new one
    this.loadCount();
    
    // Display initial count
    this.displayCount();
    
    // Set up click handler
    this.element.style.cursor = 'pointer';
    this.element.addEventListener('click', () => {
      window.location.href = this.registrationUrl;
    });
    
    // Update count every hour
    setInterval(() => {
      this.updateCount();
    }, this.updateInterval);
  }
  
  loadCount() {
    const saved = localStorage.getItem('asf26_participant_count');
    const savedTime = localStorage.getItem('asf26_count_time');
    
    if (saved && savedTime) {
      const timeDiff = Date.now() - parseInt(savedTime);
      const hoursPassed = Math.floor(timeDiff / this.updateInterval);
      
      if (hoursPassed > 0) {
        // Add incremental count based on hours passed
        this.currentCount = parseInt(saved) + (hoursPassed * this.getRandomIncrement());
        this.saveCount();
      } else {
        this.currentCount = parseInt(saved);
      }
    } else {
      this.currentCount = this.baseCount;
      this.saveCount();
    }
  }
  
  saveCount() {
    localStorage.setItem('asf26_participant_count', this.currentCount.toString());
    localStorage.setItem('asf26_count_time', Date.now().toString());
  }
  
  updateCount() {
    this.currentCount += this.getRandomIncrement();
    this.saveCount();
    this.animateCount();
  }
  
  getRandomIncrement() {
    // Random increment between 3 and 12 per hour
    return Math.floor(Math.random() * 10) + 3;
  }
  
  displayCount() {
    if (this.element) {
      this.element.textContent = this.formatNumber(this.currentCount);
    }
  }
  
  animateCount() {
    // Animate the number change
    const start = this.currentCount - this.getRandomIncrement();
    const end = this.currentCount;
    const duration = 1000; // 1 second
    const startTime = Date.now();
    
    const animate = () => {
      const now = Date.now();
      const progress = Math.min((now - startTime) / duration, 1);
      const current = Math.floor(start + (end - start) * progress);
      
      if (this.element) {
        this.element.textContent = this.formatNumber(current);
      }
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }
  
  formatNumber(num) {
    return num.toLocaleString('en-US');
  }
}

// Auto-initialize if element exists
document.addEventListener('DOMContentLoaded', () => {
  const counterElement = document.getElementById('participant-counter');
  if (counterElement) {
    new ParticipantCounter('participant-counter', 'register.html');
  }
});
