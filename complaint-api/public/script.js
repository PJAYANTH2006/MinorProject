// script.js

// URLs
const API_URL = '/complaints';

// Handle Complaint Submission (User Side)
const complaintForm = document.getElementById('complaintForm');

if (complaintForm) {
    complaintForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const nameData = document.getElementById('name').value;
        const categoryData = document.getElementById('category').value;
        const deskData = document.getElementById('desk').value;
        const issueData = document.getElementById('issue').value;
        const messageBox = document.getElementById('message');

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ 
                    name: nameData, 
                    desk: deskData,
                    issue: issueData,
                    category: categoryData 
                })
            });

            if (response.ok) {
                const result = await response.json();
                messageBox.innerHTML = `<i class="fas fa-check-circle"></i> Ticket #${result.id} Logged Successfully`;
                messageBox.className = 'success';
                messageBox.classList.remove('hidden');
                complaintForm.reset();
            } else {
                throw new Error('Failed to submit');
            }
        } catch (error) {
            console.error('Error:', error);
            messageBox.textContent = 'Something went wrong. Please try again.';
            messageBox.className = 'error';
            messageBox.classList.remove('hidden');
        }
    });
}

// Handle Admin Dashboard (Admin Side)
const complaintsTable = document.getElementById('complaintsTable');

if (complaintsTable) {
    // Function to fetch and display complaints
    const loadComplaints = async () => {
        try {
            const response = await fetch(API_URL);
            const complaints = await response.json();
            const tbody = complaintsTable.querySelector('tbody');
            const noDataMsg = document.getElementById('noDataMessage');

            tbody.innerHTML = ''; // Clear existing rows

            if (complaints.length === 0) {
                noDataMsg.classList.remove('hidden');
            } else {
                noDataMsg.classList.add('hidden');
                
                complaints.forEach(complaint => {
                    const tr = document.createElement('tr');
                    
                    tr.innerHTML = `
                        <td><strong>#${complaint.id}</strong></td>
                        <td><span class="user-name">${complaint.name}</span></td>
                        <td><span class="category-tag">${complaint.category || 'General'}</span></td>
                        <td class="issue-desc">${complaint.issue}</td>
                        <td class="date-col">${complaint.date}</td>
                        <td><span class="status-badge status-${complaint.status}">${complaint.status.toUpperCase()}</span></td>
                        <td>
                            <div class="action-group">
                                ${complaint.status === 'pending' ? `
                                <button class="action-btn btn-resolve" onclick="updateStatus(${complaint.id}, 'resolved')" title="Resolve"><i class="fas fa-check"></i></button>
                                <button class="action-btn btn-reject" onclick="updateStatus(${complaint.id}, 'rejected')" title="Reject"><i class="fas fa-times"></i></button>
                                ` : ''}
                                <button class="action-btn btn-delete" onclick="deleteComplaint(${complaint.id})" title="Delete"><i class="fas fa-trash"></i></button>
                            </div>
                        </td>
                    `;
                    tbody.appendChild(tr);
                });
            }
        } catch (error) {
            console.error('Error fetching complaints:', error);
        }
    };

    // Load on start
    loadComplaints();
    loadHistory(); // Load history log
}

// Fetch and display history log
async function loadHistory() {
    const historyContainer = document.getElementById('historyLog');
    if (!historyContainer) return;

    try {
        const response = await fetch('/history');
        const history = await response.json();

        if (history.length === 0) {
            historyContainer.innerHTML = '<p style="color: var(--text-secondary);">No recent activity recorded.</p>';
            return;
        }

        historyContainer.innerHTML = history.map(log => `
            <div class="log-entry">
                <span>
                    <span class="log-action">[${log.action}]</span>
                    ${log.details}
                </span>
                <span class="log-time">${log.timestamp}</span>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error fetching history:', error);
        historyContainer.innerHTML = '<p style="color: var(--danger);">Failed to load history.</p>';
    }
}


async function updateStatus(id, newStatus) {
    if (!confirm(`Mark complaint #${id} as ${newStatus}?`)) return;

    // Determine endpoint based on status
    const action = newStatus === 'resolved' ? 'resolve' : 'reject';
    
    try {
        const response = await fetch(`${API_URL}/${id}/${action}`, {
            method: 'PUT',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': 'tech-admin-token' 
            }
        });

        if (response.ok) {
            location.reload(); 
        } else {
            alert('Failed to update status');
        }
    } catch (err) {
        console.error(err);
        alert('Error updating status');
    }
}

async function deleteComplaint(id) {
    if (!confirm(`Are you sure you want to delete complaint #${id}?`)) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE',
            headers: { 
                'Authorization': 'tech-admin-token' 
            }
        });

        if (response.ok) {
            location.reload();
        } else {
            alert('Failed to delete');
        }
    } catch (err) {
        console.error(err);
        alert('Error deleting complaint');
    }
}
