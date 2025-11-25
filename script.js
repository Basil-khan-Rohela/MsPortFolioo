// script.js
document.addEventListener('DOMContentLoaded', function() {
  // Menu toggle functionality
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  
  menuToggle.addEventListener('click', function() {
    nav.classList.toggle('active');
    this.textContent = nav.classList.contains('active') ? '✕' : '☰';
  });

  // Close menu when clicking on a link
  document.querySelectorAll('.nav a').forEach(link => {
    link.addEventListener('click', function() {
      nav.classList.remove('active');
      menuToggle.textContent = '☰';
    });
  });

  // Update year in footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // Create floating elements
  createFloatingElements();

  // Scroll animations
  initScrollAnimations();

  // Add hover effects to buttons
  initButtonEffects();
});

function createFloatingElements() {
  const floatingContainer = document.createElement('div');
  floatingContainer.className = 'floating-elements';
  
  for (let i = 0; i < 3; i++) {
    const element = document.createElement('div');
    element.className = 'floating-element';
    floatingContainer.appendChild(element);
  }
  
  document.body.appendChild(floatingContainer);
}

function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);

  // Observe elements for animation
  document.querySelectorAll('.education-card, .expertise-card, .software-item, .contact-card, .section-title, .about-inner, .projects-inner, .contact-form').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
  });
}

function initButtonEffects() {
  const buttons = document.querySelectorAll('.btn');
  
  buttons.forEach(button => {
    button.addEventListener('mouseenter', function(e) {
      const x = e.pageX - this.offsetLeft;
      const y = e.pageY - this.offsetTop;
      
      this.style.setProperty('--x', x + 'px');
      this.style.setProperty('--y', y + 'px');
    });
  });
}

document.getElementById('downloadCV').addEventListener('click', function(e) {
    e.preventDefault(); // link ka default navigation stop
    const url = this.href;

    // Create an invisible <a> element
    const a = document.createElement('a');
    a.href = url;

    // Set the desired download file name
    a.download = 'Muhammad-Sharjeel-Resume.pdf';

    // Append to body
    document.body.appendChild(a);

    // Trigger click
    a.click();

    // Remove element
    document.body.removeChild(a);
});



function sendToWhatsApp() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    let phoneNumber = "+923158503291"; // Your WhatsApp number

    let finalMessage = 
        "Hello!%0A%0A" +
        "We visited your *Portfolio* and received a new contact request.%0A%0A" +
        "*Name:* " + name + "%0A" +
        "*Email:* " + email + "%0A" +
        "*Message:* " + message + "%0A%0A" +
        "Thank you for reaching out!";

    let url = "https://api.whatsapp.com/send?phone=" + phoneNumber + "&text=" + finalMessage;

    window.open(url, "_blank");
}


