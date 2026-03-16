// Modal functions
function openRegisterModal() {
    document.getElementById('registerModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeRegisterModal() {
    document.getElementById('registerModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('registerModal');
    if (event.target == modal) {
        closeRegisterModal();
    }
}

// Handle form submission
function handleSubmit(event) {
    event.preventDefault();
    
    // Get form data
    const formData = {
        fullname: document.getElementById('fullname').value,
        class: document.getElementById('class').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        englishLevel: document.getElementById('english-level').value,
        reason: document.getElementById('reason').value
    };
    
    // Validate form
    if (validateForm(formData)) {
        // Show success message
        showSuccessMessage();
        
        // Clear form
        document.getElementById('registerForm').reset();
        
        // Close modal after 2 seconds
        setTimeout(() => {
            closeRegisterModal();
        }, 2000);
    }
}

// Validate form
function validateForm(data) {
    // Check required fields
    if (!data.fullname || !data.class || !data.email || !data.phone) {
        alert('Vui lòng điền đầy đủ thông tin bắt buộc!');
        return false;
    }
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        alert('Email không hợp lệ!');
        return false;
    }
    
    // Validate phone (Vietnam phone number)
    const phoneRegex = /(84|0[3|5|7|8|9])+([0-9]{8})\b/;
    if (!phoneRegex.test(data.phone)) {
        alert('Số điện thoại không hợp lệ!');
        return false;
    }
    
    // Validate class format
    const classRegex = /^[1-9][0-2]?[A-Z][0-9]?$/;
    if (!classRegex.test(data.class)) {
        alert('Lớp không hợp lệ! (VD: 10A1, 11A, 12B2)');
        return false;
    }
    
    return true;
}

// Show success message
function showSuccessMessage() {
    const modalContent = document.querySelector('.modal-content');
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.innerHTML = '<i class="fas fa-check-circle"></i> Đăng ký thành công! Chúng tôi sẽ liên hệ với bạn sớm nhất.';
    
    modalContent.insertBefore(successDiv, modalContent.firstChild);
    
    // Remove success message after 2 seconds
    setTimeout(() => {
        successDiv.remove();
    }, 2000);
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.background = 'linear-gradient(135deg, #5a67d8 0%, #6b46a1 100%)';
    } else {
        header.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    }
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements
document.querySelectorAll('.feature, .activity-card, .event-item, .contact-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.5s ease-in-out';
    observer.observe(el);
});

// Prevent default form submission
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('registerForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
        });
    }
});