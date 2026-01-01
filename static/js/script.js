// Purchase Functionality
function purchaseItem(itemId) {
    fetch('/purchase', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ item_id: itemId })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showNotification(`✅ ${data.message}`, 'success');
            showTransactionDetails(data);
        } else {
            showNotification(`❌ ${data.message}`, 'error');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showNotification('❌ Purchase failed. Please try again.', 'error');
    });
}

// Add to Cart Functionality
function addToCart(itemId) {
    fetch('/cart/add', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ item_id: itemId })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showNotification(`🛒 ${data.message}`, 'info');
        } else {
            showNotification(`❌ ${data.message}`, 'error');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showNotification('❌ Failed to add to cart.', 'error');
    });
}

// Show Notification
function showNotification(message, type) {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Create new notification
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    let icon = '📢';
    if (type === 'success') icon = '✅';
    if (type === 'error') icon = '❌';
    if (type === 'info') icon = '🛒';
    
    notification.innerHTML = `
        <span class="notification-icon">${icon}</span>
        <span class="notification-message">${message}</span>
    `;

    document.body.appendChild(notification);

    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// Show Transaction Details
function showTransactionDetails(data) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>🎉 Purchase Successful!</h2>
                <button class="close-modal" onclick="this.parentElement.parentElement.remove()">×</button>
            </div>
            <div class="modal-body">
                <div class="transaction-details">
                    <p><strong>Item:</strong> ${data.item}</p>
                    <p><strong>Price:</strong> ${data.price}</p>
                    <p><strong>Transaction ID:</strong> ${data.transaction_id}</p>
                    <p><strong>Status:</strong> <span class="status-success">Completed</span></p>
                </div>
                <div class="modal-actions">
                    <button class="btn-download" onclick="downloadReceipt('${data.transaction_id}')">
                        📥 Download Receipt
                    </button>
                    <button class="btn-close" onclick="this.parentElement.parentElement.parentElement.remove()">
                        Continue Shopping
                    </button>
                </div>
            </div>
        </div>
    `;

    // Add modal styles
    const style = document.createElement('style');
    style.textContent = `
        .modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 2000;
            backdrop-filter: blur(5px);
        }
        .modal-content {
            background: linear-gradient(145deg, var(--gray), var(--dark));
            border-radius: 15px;
            padding: 2rem;
            max-width: 500px;
            width: 90%;
            border: 2px solid var(--primary);
            box-shadow: 0 0 50px rgba(0, 178, 255, 0.5);
        }
        .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 2rem;
            border-bottom: 1px solid rgba(0, 178, 255, 0.3);
            padding-bottom: 1rem;
        }
        .modal-header h2 {
            font-family: 'Orbitron', sans-serif;
            color: var(--primary);
        }
        .close-modal {
            background: none;
            border: none;
            color: var(--light);
            font-size: 2rem;
            cursor: pointer;
            transition: color 0.3s ease;
        }
        .close-modal:hover {
            color: var(--secondary);
        }
        .transaction-details {
            background: rgba(0, 178, 255, 0.1);
            padding: 1.5rem;
            border-radius: 10px;
            margin-bottom: 2rem;
        }
        .transaction-details p {
            margin: 0.5rem 0;
            font-size: 1.1rem;
        }
        .status-success {
            color: var(--success);
            font-weight: 600;
        }
        .modal-actions {
            display: flex;
            gap: 1rem;
        }
        .btn-download, .btn-close {
            flex: 1;
            padding: 1rem;
            border: none;
            border-radius: 8px;
            font-family: 'Orbitron', sans-serif;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        .btn-download {
            background: linear-gradient(45deg, var(--primary), var(--primary-dark));
            color: white;
        }
        .btn-close {
            background: rgba(255, 77, 141, 0.2);
            color: var(--secondary);
            border: 1px solid var(--secondary);
        }
        .btn-download:hover, .btn-close:hover {
            transform: scale(1.05);
            box-shadow: var(--glow);
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(modal);
}

// Download Receipt
function downloadReceipt(transactionId) {
    const receiptContent = `
        RO-BALTIC SHOP
        -------------------------
        Transaction ID: ${transactionId}
        Date: ${new Date().toLocaleString()}
        Status: COMPLETED
        Thank you for your purchase!
        
        Kelompok 3:
        - Sholahuddin Zanky (2311102201)
        - Muhammad Ilham Salam (2311102202)
        - Muhammad Ihab Aufa Rafi (2311102226)
    `;

    const blob = new Blob([receiptContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `receipt-${transactionId}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    showNotification('📥 Receipt downloaded successfully!', 'success');
}

// Add CSS for slideOut animation
document.addEventListener('DOMContentLoaded', function() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
});