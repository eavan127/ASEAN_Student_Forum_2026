/* ================================================
   Event Countdown Timer
   Countdown to 30 June 2026, 09:00 MYT
   ================================================ */

class EventCountdown {
  constructor(elementId, targetDate) {
    this.element = document.getElementById(elementId);
    this.targetDate = new Date(targetDate);
    
    // Convert to MYT (UTC+8)
    this.targetDate.setHours(9, 0, 0, 0);
    
    this.init();
  }
  
  init() {
    if (!this.element) return;
    
    // Create countdown structure
    this.createStructure();
    
    // Update immediately
    this.updateCountdown();
    
    // Update every second
    this.interval = setInterval(() => {
      this.updateCountdown();
    }, 1000);
  }
  
  createStructure() {
    this.element.innerHTML = `
      <div class="countdown-grid">
        <div class="countdown-item">
          <span class="countdown-number" id="days">0</span>
          <span class="countdown-label">Days</span>
        </div>
        <div class="countdown-item">
          <span class="countdown-number" id="hours">0</span>
          <span class="countdown-label">Hours</span>
        </div>
        <div class="countdown-item">
          <span class="countdown-number" id="minutes">0</span>
          <span class="countdown-label">Minutes</span>
        </div>
        <div class="countdown-item">
          <span class="countdown-number" id="seconds">0</span>
          <span class="countdown-label">Seconds</span>
        </div>
      </div>
    `;
    
    this.daysEl = this.element.querySelector('#days');
    this.hoursEl = this.element.querySelector('#hours');
    this.minutesEl = this.element.querySelector('#minutes');
    this.secondsEl = this.element.querySelector('#seconds');
  }
  
  updateCountdown() {
    const now = new Date();
    const diff = this.targetDate - now;
    
    if (diff <= 0) {
      this.displayEventStarted();
      clearInterval(this.interval);
      return;
    }
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    
    if (this.daysEl) this.daysEl.textContent = this.padZero(days);
    if (this.hoursEl) this.hoursEl.textContent = this.padZero(hours);
    if (this.minutesEl) this.minutesEl.textContent = this.padZero(minutes);
    if (this.secondsEl) this.secondsEl.textContent = this.padZero(seconds);
  }
  
  padZero(num) {
    return num.toString().padStart(2, '0');
  }
  
  displayEventStarted() {
    if (this.element) {
      this.element.innerHTML = `
        <div style="text-align: center; padding: 2rem;">
          <h2 style="color: var(--white); font-size: 2rem; margin-bottom: 1rem;">🎉 ASF 2026 is Live!</h2>
          <p style="color: var(--white); opacity: 0.9;">The event has started. Join us now!</p>
        </div>
      `;
    }
  }
}

// Auto-initialize if element exists
document.addEventListener('DOMContentLoaded', () => {
  const countdownElement = document.getElementById('countdown');
  if (countdownElement) {
    // Target: 30 June 2026, 09:00 MYT
    new EventCountdown('countdown', '2026-06-30T09:00:00+08:00');
  }
});
