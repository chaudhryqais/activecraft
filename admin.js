// Mock Data for Admin
const recentOrders = [
    { id: '#ORD-1025', customer: 'Sarah Jenkins', date: 'Mar 15, 2026', amount: 245.00, status: 'Completed' },
    { id: '#ORD-1026', customer: 'Michael Chen', date: 'Mar 15, 2026', amount: 120.50, status: 'Pending' },
    { id: '#ORD-1027', customer: 'Emma Watson', date: 'Mar 14, 2026', amount: 85.00, status: 'Completed' },
    { id: '#ORD-1028', customer: 'David O\'Brien', date: 'Mar 14, 2026', amount: 450.00, status: 'Pending' },
    { id: '#ORD-1029', customer: 'Olivia Smith', date: 'Mar 13, 2026', amount: 65.00, status: 'Cancelled' }
];

const mockProducts = [
    { id: 101, title: 'Performance Running Tracksuit', category: 'Sportswear', price: 75.00, stock: 124, status: 'Active' },
    { id: 102, title: 'Volt Green Seamless Leggings', category: 'Activewear', price: 55.00, stock: 45, status: 'Active' },
    { id: 103, title: 'Pro-Fit Muscle T-Shirt', category: 'Gymwear', price: 35.00, stock: 8, status: 'Low Stock' },
    { id: 104, title: 'Heavy-Duty Lift Shorts', category: 'Gymwear', price: 40.00, stock: 0, status: 'Out of Stock' }
];

// DOM Elements
const sidebar = document.getElementById('sidebar');
const sidebarToggle = document.getElementById('sidebar-toggle');
const mainContent = document.getElementById('main-content');
const menuItems = document.querySelectorAll('.sidebar-menu li');
const views = document.querySelectorAll('.view');
const productModal = document.getElementById('product-modal');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderRecentOrders();
    renderProducts();
    
    // Sidebar Toggle
    sidebarToggle.addEventListener('click', () => {
        sidebar.classList.toggle('collapsed');
        mainContent.classList.toggle('expanded');
    });

    // View Navigation
    menuItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove active class from all menu items and views
            menuItems.forEach(mi => mi.classList.remove('active'));
            views.forEach(v => v.classList.remove('active'));
            
            // Add active class to clicked item
            item.classList.add('active');
            
            // Show corresponding view
            const viewId = `view-${item.dataset.view}`;
            document.getElementById(viewId).classList.add('active');
        });
    });
});

// Render Recent Orders
function renderRecentOrders() {
    const tbody = document.getElementById('recent-orders-tbody');
    let html = '';
    
    recentOrders.forEach(order => {
        const statusClass = order.status === 'Completed' ? 'status-completed' : (order.status === 'Pending' ? 'status-pending' : 'status-cancelled');
        html += `
            <tr>
                <td><strong>${order.id}</strong></td>
                <td>${order.customer}</td>
                <td>${order.date}</td>
                <td>$${order.amount.toFixed(2)}</td>
                <td><span class="status-badge ${statusClass}">${order.status}</span></td>
                <td>
                    <button class="btn btn-outline btn-sm"><i class='bx bx-dots-vertical-rounded'></i></button>
                </td>
            </tr>
        `;
    });
    
    tbody.innerHTML = html;
}

// Render Products
function renderProducts() {
    const tbody = document.getElementById('products-tbody');
    let html = '';
    
    // Reverse to show new products first
    [...mockProducts].reverse().forEach(product => {
        let statusClass = 'status-active';
        if (product.status === 'Low Stock') statusClass = 'status-pending';
        if (product.status === 'Out of Stock') statusClass = 'status-cancelled';
        
        html += `
            <tr>
                <td><strong>${product.title}</strong></td>
                <td>${product.category}</td>
                <td>$${product.price.toFixed(2)}</td>
                <td>${product.stock}</td>
                <td><span class="status-badge ${statusClass}">${product.status}</span></td>
                <td>
                    <button class="btn btn-outline btn-sm" style="margin-right: 5px;"><i class='bx bx-edit-alt'></i></button>
                    <button class="btn btn-outline btn-sm" style="color: #ef4444; border-color: #ef4444;"><i class='bx bx-trash'></i></button>
                </td>
            </tr>
        `;
    });
    
    tbody.innerHTML = html;
}

// Modal Functions
window.toggleProductModal = function() {
    productModal.classList.toggle('active');
};

window.submitProduct = function() {
    const title = document.getElementById('product-title').value;
    const category = document.getElementById('product-category').value;
    const price = parseFloat(document.getElementById('product-price').value);
    
    // basic validation
    if(!title || !price || isNaN(price)) return;
    
    const newProduct = {
        id: Date.now(),
        title: title,
        category: category.charAt(0).toUpperCase() + category.slice(1),
        price: price,
        stock: 100,
        status: 'Active'
    };
    
    mockProducts.push(newProduct);
    renderProducts();
    toggleProductModal();
    document.getElementById('add-product-form').reset();
    
    // Simple alert for demo
    alert('Product added successfully to demo dashboard!');
};
