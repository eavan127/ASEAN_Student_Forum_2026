/* ================================================
   Filter System for Topics and CSR
   Dynamic filtering with smooth animations
   ================================================ */

class FilterSystem {
  constructor(filterContainerId, itemsContainerId) {
    this.filterContainer = document.getElementById(filterContainerId);
    this.itemsContainer = document.getElementById(itemsContainerId);
    this.currentFilter = 'all';
    
    this.init();
  }
  
  init() {
    if (!this.filterContainer || !this.itemsContainer) return;
    
    // Get all filter buttons
    this.filterButtons = this.filterContainer.querySelectorAll('.filter-btn');
    
    // Add click handlers
    this.filterButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        this.handleFilterClick(e.target);
      });
    });
    
    // Set initial filter
    this.filterItems('all');
  }
  
  handleFilterClick(button) {
    const filter = button.getAttribute('data-filter');
    
    // Update active state
    this.filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    
    // Filter items
    this.filterItems(filter);
    this.currentFilter = filter;
  }
  
  filterItems(filter) {
    const items = this.itemsContainer.querySelectorAll('[data-category]');
    
    items.forEach(item => {
      const categories = item.getAttribute('data-category').split(',').map(c => c.trim());
      
      if (filter === 'all' || categories.includes(filter)) {
        this.showItem(item);
      } else {
        this.hideItem(item);
      }
    });
  }
  
  showItem(item) {
    item.style.display = '';
    setTimeout(() => {
      item.classList.add('visible');
    }, 10);
  }
  
  hideItem(item) {
    item.classList.remove('visible');
    setTimeout(() => {
      item.style.display = 'none';
    }, 300);
  }
}

// Auto-initialize if elements exist
document.addEventListener('DOMContentLoaded', () => {
  // Topics filter
  const topicsFilter = document.getElementById('topics-filter');
  if (topicsFilter) {
    new FilterSystem('topics-filter', 'topics-grid');
  }
  
  // CSR filter
  const csrFilter = document.getElementById('csr-filter');
  if (csrFilter) {
    new FilterSystem('csr-filter', 'csr-grid');
  }
});
