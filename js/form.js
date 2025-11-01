/* ================================================
   Contact Form Validation
   Client-side validation with accessibility
   ================================================ */

class ContactForm {
  constructor(formId) {
    this.form = document.getElementById(formId);
    this.init();
  }
  
  init() {
    if (!this.form) return;
    
    this.form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      if (this.validateForm()) {
        this.submitForm();
      }
    });
    
    // Real-time validation on blur
    const inputs = this.form.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
      input.addEventListener('blur', () => {
        this.validateField(input);
      });
    });
  }
  
  validateForm() {
    let isValid = true;
    
    // Clear previous errors
    this.clearErrors();
    
    // Get form fields
    const name = this.form.querySelector('#name');
    const email = this.form.querySelector('#email');
    const university = this.form.querySelector('#university');
    const country = this.form.querySelector('#country');
    const message = this.form.querySelector('#message');
    
    // Validate name
    if (!name.value.trim()) {
      this.showError(name, 'Name is required');
      isValid = false;
    } else if (name.value.trim().length < 2) {
      this.showError(name, 'Name must be at least 2 characters');
      isValid = false;
    }
    
    // Validate email
    if (!email.value.trim()) {
      this.showError(email, 'Email is required');
      isValid = false;
    } else if (!this.isValidEmail(email.value)) {
      this.showError(email, 'Please enter a valid email address');
      isValid = false;
    }
    
    // Validate university
    if (!university.value.trim()) {
      this.showError(university, 'University is required');
      isValid = false;
    }
    
    // Validate country
    if (!country.value) {
      this.showError(country, 'Please select a country');
      isValid = false;
    }
    
    // Validate message
    if (!message.value.trim()) {
      this.showError(message, 'Message is required');
      isValid = false;
    } else if (message.value.trim().length < 10) {
      this.showError(message, 'Message must be at least 10 characters');
      isValid = false;
    }
    
    return isValid;
  }
  
  validateField(field) {
    const value = field.value.trim();
    const fieldName = field.getAttribute('name') || field.id;
    
    this.clearFieldError(field);
    
    if (field.hasAttribute('required') && !value) {
      this.showError(field, `${this.capitalize(fieldName)} is required`);
      return false;
    }
    
    if (field.type === 'email' && value && !this.isValidEmail(value)) {
      this.showError(field, 'Please enter a valid email address');
      return false;
    }
    
    return true;
  }
  
  isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }
  
  showError(field, message) {
    const formGroup = field.closest('.form-group');
    if (formGroup) {
      const errorEl = document.createElement('div');
      errorEl.className = 'form-error';
      errorEl.textContent = message;
      errorEl.setAttribute('role', 'alert');
      formGroup.appendChild(errorEl);
      
      field.setAttribute('aria-invalid', 'true');
      field.style.borderColor = '#EF4444';
    }
  }
  
  clearErrors() {
    const errors = this.form.querySelectorAll('.form-error');
    errors.forEach(error => error.remove());
    
    const fields = this.form.querySelectorAll('input, textarea, select');
    fields.forEach(field => {
      field.removeAttribute('aria-invalid');
      field.style.borderColor = '';
    });
  }
  
  clearFieldError(field) {
    const formGroup = field.closest('.form-group');
    if (formGroup) {
      const error = formGroup.querySelector('.form-error');
      if (error) error.remove();
      
      field.removeAttribute('aria-invalid');
      field.style.borderColor = '';
    }
  }
  
  capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }
  
  async submitForm() {
    const formData = new FormData(this.form);
    const data = Object.fromEntries(formData);
    
    // Show loading state
    const submitBtn = this.form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    
    try {
      // Simulate form submission (replace with actual endpoint)
      await this.mockSubmit(data);
      
      // Show success message
      this.showSuccessMessage();
      this.form.reset();
      
    } catch (error) {
      alert('There was an error submitting the form. Please try again.');
      console.error('Form submission error:', error);
    } finally {
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }
  }
  
  mockSubmit(data) {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log('Form submitted:', data);
        resolve();
      }, 1500);
    });
  }
  
  showSuccessMessage() {
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.style.cssText = `
      background: #10B981;
      color: white;
      padding: 1rem 1.5rem;
      border-radius: 0.5rem;
      margin-bottom: 1.5rem;
      text-align: center;
      font-weight: 500;
    `;
    successDiv.textContent = '✓ Thank you! Your message has been sent successfully.';
    
    this.form.insertBefore(successDiv, this.form.firstChild);
    
    // Remove after 5 seconds
    setTimeout(() => {
      successDiv.remove();
    }, 5000);
  }
}

// Auto-initialize if form exists
document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    new ContactForm('contact-form');
  }
});
