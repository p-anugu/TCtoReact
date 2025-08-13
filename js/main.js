// Main JavaScript for ThriveCart Design System

// Toast Notification System
function showToast(type, title, message) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const iconMap = {
        success: '✅',
        error: '❌',
        warning: '⚠️',
        info: 'ℹ️'
    };
    
    toast.innerHTML = `
        <div class="toast-icon ${type}">${iconMap[type]}</div>
        <div class="toast-content">
            <div class="toast-title">${title}</div>
            <div class="toast-message">${message}</div>
        </div>
        <button class="toast-close" onclick="removeToast(this)">×</button>
    `;
    
    container.appendChild(toast);
    
    // Show toast with animation
    setTimeout(() => {
        toast.classList.add('show');
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        removeToast(toast);
    }, 5000);
}

function removeToast(toast) {
    if (typeof toast === 'string') {
        toast = document.querySelector(toast);
    }
    if (toast.classList.contains('show')) {
        toast.classList.remove('show');
        setTimeout(() => {
            toast.remove();
        }, 300);
    }
}

// Modal System
function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function hideModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function confirmAction() {
    hideModal('confirm-modal');
    showToast('success', 'Confirmed!', 'The action has been completed successfully.');
}

// Copy to Clipboard Functions
function copyToClipboard(button, text) {
    navigator.clipboard.writeText(text).then(() => {
        const originalText = button.innerHTML;
        button.innerHTML = '<span>✅</span><span>Copied!</span>';
        button.classList.add('copied');
        
        setTimeout(() => {
            button.innerHTML = originalText;
            button.classList.remove('copied');
        }, 2000);
        
        showToast('success', 'Copied!', 'Text copied to clipboard');
    }).catch(() => {
        showToast('error', 'Error', 'Failed to copy to clipboard');
    });
}

function copyCodeToClipboard(button) {
    const codeBlock = button.parentElement.querySelector('.code-block');
    const text = codeBlock.textContent;
    
    navigator.clipboard.writeText(text).then(() => {
        const originalText = button.innerHTML;
        button.innerHTML = '<span>✅</span><span>Copied!</span>';
        
        setTimeout(() => {
            button.innerHTML = originalText;
        }, 2000);
        
        showToast('success', 'Copied!', 'Code copied to clipboard');
    }).catch(() => {
        showToast('error', 'Error', 'Failed to copy code to clipboard');
    });
}

// Welcome toast on page load
window.addEventListener('load', function() {
    setTimeout(() => {
        showToast('info', 'Interactive Demo!', 'All components are fully functional - try them out!');
    }, 1000);
});

// Close modals with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        const activeModal = document.querySelector('.modal-overlay.active');
        if (activeModal) {
            activeModal.classList.remove('active');
        }
    }
}); 