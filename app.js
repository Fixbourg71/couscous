// PhoneRepair Pro - Application JavaScript

// Initialize data storage
let repairs = JSON.parse(localStorage.getItem('repairs')) || [];

// Navigation
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
            
            // Update active link
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Initialize admin dashboard
    updateAdminDashboard();

    // Set minimum date for appointment
    const dateInput = document.getElementById('appointmentDate');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }
});

// Scroll to section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Booking Form Submission
const bookingForm = document.getElementById('bookingForm');
if (bookingForm) {
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Generate tracking number
        const trackingNumber = 'RPR' + Date.now().toString().slice(-8);
        
        // Get form data
        const repair = {
            id: trackingNumber,
            customerName: document.getElementById('customerName').value,
            customerEmail: document.getElementById('customerEmail').value,
            customerPhone: document.getElementById('customerPhone').value,
            deviceBrand: document.getElementById('deviceBrand').value,
            deviceModel: document.getElementById('deviceModel').value,
            repairType: document.getElementById('repairType').value,
            appointmentDate: document.getElementById('appointmentDate').value,
            description: document.getElementById('description').value,
            status: 'pending',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        
        // Save to storage
        repairs.push(repair);
        localStorage.setItem('repairs', JSON.stringify(repairs));
        
        // Show success message
        document.getElementById('trackingNumber').textContent = trackingNumber;
        bookingForm.style.display = 'none';
        document.getElementById('bookingSuccess').style.display = 'block';
        
        // Update admin dashboard
        updateAdminDashboard();
        
        // Send confirmation email (simulated)
        console.log('Confirmation email sent to:', repair.customerEmail);
    });
}

// Reset booking form
function resetBookingForm() {
    const bookingForm = document.getElementById('bookingForm');
    bookingForm.reset();
    bookingForm.style.display = 'block';
    document.getElementById('bookingSuccess').style.display = 'none';
}

// Track repair
function trackRepair() {
    const trackingInput = document.getElementById('trackingInput').value.trim();
    const trackingResult = document.getElementById('trackingResult');
    const trackingNotFound = document.getElementById('trackingNotFound');
    
    if (!trackingInput) {
        alert('Veuillez entrer un numéro de suivi');
        return;
    }
    
    // Find repair
    const repair = repairs.find(r => r.id === trackingInput);
    
    if (repair) {
        // Display repair information
        document.getElementById('trackingId').textContent = repair.id;
        document.getElementById('trackingCustomer').textContent = repair.customerName;
        document.getElementById('trackingDevice').textContent = `${repair.deviceBrand} ${repair.deviceModel}`;
        document.getElementById('trackingType').textContent = repair.repairType;
        document.getElementById('trackingDate').textContent = new Date(repair.createdAt).toLocaleDateString('fr-FR');
        
        // Update timeline based on status
        updateTimeline(repair.status);
        
        trackingResult.style.display = 'block';
        trackingNotFound.style.display = 'none';
    } else {
        trackingResult.style.display = 'none';
        trackingNotFound.style.display = 'block';
    }
}

// Update timeline
function updateTimeline(status) {
    const statuses = ['pending', 'diagnostic', 'repair', 'testing', 'ready'];
    const currentIndex = statuses.indexOf(status);
    
    statuses.forEach((s, index) => {
        const element = document.getElementById(`timeline-${s}`);
        if (element) {
            element.classList.remove('completed', 'active');
            if (index < currentIndex) {
                element.classList.add('completed');
            } else if (index === currentIndex) {
                element.classList.add('active');
            }
        }
    });
}

// Update admin dashboard
function updateAdminDashboard() {
    // Update statistics
    const totalRepairs = repairs.length;
    const pendingRepairs = repairs.filter(r => r.status === 'pending').length;
    const inProgressRepairs = repairs.filter(r => ['diagnostic', 'repair', 'testing'].includes(r.status)).length;
    const completedRepairs = repairs.filter(r => r.status === 'ready').length;
    
    document.getElementById('totalRepairs').textContent = totalRepairs;
    document.getElementById('pendingRepairs').textContent = pendingRepairs;
    document.getElementById('inProgressRepairs').textContent = inProgressRepairs;
    document.getElementById('completedRepairs').textContent = completedRepairs;
    
    // Update table
    const tableBody = document.getElementById('repairsTableBody');
    
    if (repairs.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="7" class="no-data">Aucune réparation enregistrée</td></tr>';
    } else {
        tableBody.innerHTML = repairs.map(repair => `
            <tr>
                <td>${repair.id}</td>
                <td>${repair.customerName}</td>
                <td>${repair.deviceBrand} ${repair.deviceModel}</td>
                <td>${repair.repairType}</td>
                <td>${new Date(repair.createdAt).toLocaleDateString('fr-FR')}</td>
                <td><span class="status-badge status-${repair.status}">${getStatusLabel(repair.status)}</span></td>
                <td>
                    <button class="action-btn btn-update" onclick="updateRepairStatus('${repair.id}')">Mettre à jour</button>
                    <button class="action-btn btn-delete" onclick="deleteRepair('${repair.id}')">Supprimer</button>
                </td>
            </tr>
        `).join('');
    }
}

// Get status label
function getStatusLabel(status) {
    const labels = {
        'pending': 'En attente',
        'diagnostic': 'Diagnostic',
        'repair': 'Réparation',
        'testing': 'Tests',
        'ready': 'Prêt'
    };
    return labels[status] || status;
}

// Update repair status
function updateRepairStatus(repairId) {
    const repair = repairs.find(r => r.id === repairId);
    if (!repair) return;
    
    const statuses = ['pending', 'diagnostic', 'repair', 'testing', 'ready'];
    const currentIndex = statuses.indexOf(repair.status);
    
    if (currentIndex < statuses.length - 1) {
        repair.status = statuses[currentIndex + 1];
        repair.updatedAt = new Date().toISOString();
        
        localStorage.setItem('repairs', JSON.stringify(repairs));
        updateAdminDashboard();
        
        alert(`Statut mis à jour: ${getStatusLabel(repair.status)}`);
    } else {
        alert('Cette réparation est déjà terminée');
    }
}

// Delete repair
function deleteRepair(repairId) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette réparation?')) {
        repairs = repairs.filter(r => r.id !== repairId);
        localStorage.setItem('repairs', JSON.stringify(repairs));
        updateAdminDashboard();
        alert('Réparation supprimée avec succès');
    }
}

// Add sample data for demo
function addSampleData() {
    if (repairs.length === 0) {
        const sampleRepairs = [
            {
                id: 'RPR12345678',
                customerName: 'Jean Dupont',
                customerEmail: 'jean.dupont@email.com',
                customerPhone: '0612345678',
                deviceBrand: 'Apple',
                deviceModel: 'iPhone 13 Pro',
                repairType: 'Écran',
                appointmentDate: '2024-02-15',
                description: 'Écran cassé suite à une chute',
                status: 'repair',
                createdAt: new Date('2024-02-10').toISOString(),
                updatedAt: new Date().toISOString()
            },
            {
                id: 'RPR87654321',
                customerName: 'Marie Martin',
                customerEmail: 'marie.martin@email.com',
                customerPhone: '0687654321',
                deviceBrand: 'Samsung',
                deviceModel: 'Galaxy S22',
                repairType: 'Batterie',
                appointmentDate: '2024-02-16',
                description: 'Batterie qui se décharge rapidement',
                status: 'diagnostic',
                createdAt: new Date('2024-02-12').toISOString(),
                updatedAt: new Date().toISOString()
            },
            {
                id: 'RPR11223344',
                customerName: 'Pierre Dubois',
                customerEmail: 'pierre.dubois@email.com',
                customerPhone: '0611223344',
                deviceBrand: 'Xiaomi',
                deviceModel: 'Mi 11',
                repairType: 'Caméra',
                appointmentDate: '2024-02-14',
                description: 'Caméra arrière floue',
                status: 'ready',
                createdAt: new Date('2024-02-08').toISOString(),
                updatedAt: new Date().toISOString()
            }
        ];
        
        repairs = sampleRepairs;
        localStorage.setItem('repairs', JSON.stringify(repairs));
        updateAdminDashboard();
        console.log('Sample data added');
    }
}

// Uncomment to add sample data on first load
// addSampleData();

// Export functions for global access
window.scrollToSection = scrollToSection;
window.resetBookingForm = resetBookingForm;
window.trackRepair = trackRepair;
window.updateRepairStatus = updateRepairStatus;
window.deleteRepair = deleteRepair;
window.addSampleData = addSampleData;
