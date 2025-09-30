// App data
const app = {
    name: 'Magic Home',
    filename: 'Magic-HomeV4.apk',
    developer: 'Magic Home Technologies',
    version: '3.2.1',
    size: '55.7 MB'
};

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    initializeImageLoading();
});

// Check if images are loading properly
function checkImageLoading() {
    const images = document.querySelectorAll('img');
    console.log(`Found ${images.length} images to check`);
    
    images.forEach((img, index) => {
        console.log(`Image ${index + 1}: ${img.src}`);
        
        img.addEventListener('error', function() {
            console.error(`Failed to load image ${index + 1}:`, this.src);
            this.style.border = '2px dashed #ff0000';
            this.style.background = '#ffe6e6';
            this.style.minHeight = '200px';
            this.style.display = 'flex';
            this.style.alignItems = 'center';
            this.style.justifyContent = 'center';
            this.innerHTML = 'Image failed to load';
        });
        
        img.addEventListener('load', function() {
            console.log(`Image ${index + 1} loaded successfully:`, this.src);
            this.style.border = '2px solid #00ff00';
        });
        
        // Check if image is already loaded
        if (img.complete && img.naturalHeight !== 0) {
            console.log(`Image ${index + 1} already loaded:`, img.src);
        }
    });
}

// Initialize single app functionality
function initializeSingleApp() {
    const singleAppCard = document.querySelector('.app-card.single-app');
    if (singleAppCard) {
        singleAppCard.addEventListener('click', function(e) {
            if (!e.target.closest('.download-btn')) {
                showAppDetail('Magic Home');
            }
        });
    }
}

// Initialize image loading with error handling
function initializeImageLoading() {
    const images = document.querySelectorAll('img');
    
    images.forEach((img, index) => {
        img.addEventListener('error', function() {
            console.error(`Failed to load image ${index + 1}:`, this.src);
            this.style.border = '2px dashed #ff0000';
            this.style.background = '#ffe6e6';
            this.alt = 'Image failed to load';
        });
        
        img.addEventListener('load', function() {
            console.log(`Image ${index + 1} loaded successfully`);
        });
    });
}

// Download app functionality
function downloadApp(filename) {
    const downloadBtn = event.target.closest('.download-btn');
    
    // Show download starting
    const originalText = downloadBtn.innerHTML;
    downloadBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Starting Download...';
    downloadBtn.disabled = true;
    
    showNotification(`Starting download of ${app.name}...`, 'info');
    
    // Start actual download
    setTimeout(() => {
        const link = document.createElement('a');
        link.href = 'assets/Magic-HomeV4.apk';
        link.download = 'Magic-HomeV4.apk';
        link.style.display = 'none';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // Update button to show success
        downloadBtn.innerHTML = '<i class="fas fa-check"></i> Download Started';
        downloadBtn.classList.add('downloaded');
        
        showNotification(`${app.name} download started successfully!`, 'success');
        
        // Reset button after 3 seconds
        setTimeout(() => {
            downloadBtn.innerHTML = originalText;
            downloadBtn.classList.remove('downloaded');
            downloadBtn.disabled = false;
        }, 3000);
    }, 500);
}

// Show notification
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${getNotificationIcon(type)}"></i>
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 3000;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.2);
        transform: translateX(100%);
        transition: transform 0.3s ease-in-out;
        max-width: 400px;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Add close functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.onclick = () => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    };
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Get notification icon based on type
function getNotificationIcon(type) {
    const icons = {
        info: 'fa-info-circle',
        success: 'fa-check-circle',
        warning: 'fa-exclamation-triangle',
        error: 'fa-times-circle'
    };
    return icons[type] || icons.info;
}

// Get notification color based on type
function getNotificationColor(type) {
    const colors = {
        info: '#2196F3',
        success: '#4CAF50',
        warning: '#FF9800',
        error: '#F44336'
    };
    return colors[type] || colors.info;
}

// Initialize app cards with hover effects
function initializeAppCards() {
    appCards.forEach(card => {
        // Add loading state simulation
        const downloadBtn = card.querySelector('.download-btn');
        
        // Add click effect to app cards
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// Download app functionality
function downloadApp(filename) {
    const app = apps[filename];
    if (!app) {
        showNotification('App not found!', 'error');
        return;
    }

    // Find the download button that was clicked
    const downloadBtn = event.target.closest('.download-btn');
    
    // Show download animation
    showDownloadAnimation(downloadBtn, app.name);
    
    // Simulate download process
    simulateDownload(filename, downloadBtn);
}

// Show download animation
function showDownloadAnimation(button, appName) {
    const originalText = button.innerHTML;
    
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Downloading...';
    button.classList.add('downloading');
    button.disabled = true;
    
    // Show notification
    showNotification(`Starting download of ${appName}...`, 'info');
}

// Simulate download process
function simulateDownload(filename, button) {
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 20;
        
        if (progress >= 100) {
            clearInterval(interval);
            completeDownload(filename, button);
        } else {
            button.innerHTML = `<i class="fas fa-download"></i> ${Math.round(progress)}%`;
        }
    }, 300);
}

// Complete download
function completeDownload(filename, button) {
    const app = apps[filename];
    
    button.innerHTML = '<i class="fas fa-check"></i> Downloaded';
    button.classList.remove('downloading');
    button.classList.add('downloaded');
    
    showNotification(`${app.name} downloaded successfully!`, 'success');
    
    // Create and trigger download
    const link = document.createElement('a');
    link.href = '#'; // In a real app, this would be the actual APK file URL
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Reset button after 3 seconds
    setTimeout(() => {
        button.innerHTML = '<i class="fas fa-download"></i> Download APK';
        button.classList.remove('downloaded');
        button.disabled = false;
    }, 3000);
}

// Show notification
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${getNotificationIcon(type)}"></i>
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 3000;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.2);
        transform: translateX(100%);
        transition: transform 0.3s ease-in-out;
        max-width: 400px;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Add close functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.onclick = () => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    };
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Get notification icon based on type
function getNotificationIcon(type) {
    const icons = {
        info: 'fa-info-circle',
        success: 'fa-check-circle',
        warning: 'fa-exclamation-triangle',
        error: 'fa-times-circle'
    };
    return icons[type] || icons.info;
}

// Get notification color based on type
function getNotificationColor(type) {
    const colors = {
        info: '#2196F3',
        success: '#4CAF50',
        warning: '#FF9800',
        error: '#F44336'
    };
    return colors[type] || colors.info;
}

// Add CSS for fade in animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 10px;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        font-size: 18px;
        cursor: pointer;
        margin-left: auto;
        padding: 0;
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    .notification-close:hover {
        opacity: 0.8;
    }
`;
document.head.appendChild(style);

// Add smooth scrolling for navigation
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

// Lazy loading for images
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading
document.addEventListener('DOMContentLoaded', lazyLoadImages);
