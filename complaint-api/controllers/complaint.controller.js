
let complaints = [];
let historyLog = [];
let nextId = 1;

const logAction = (action, details) => {
    historyLog.unshift({
        id: Date.now(),
        action,
        
        details,
        timestamp: new Date().toLocaleTimeString()
    });

    if (historyLog.length > 50) historyLog.pop();
};

exports.getAllComplaints = (req, res) => {
    res.json(complaints);
};

exports.getHistory = (req, res) => {
    res.json(historyLog);
};

exports.getComplaintById = (req, res) => {
    const id = parseInt(req.params.id);
    const complaint = complaints.find(c => c.id === id);
    if (complaint) {
        res.json(complaint);
    } else {
        res.status(404).json({ message: 'Complaint not found' });
    }
};

exports.createComplaint = (req, res) => {
    const { name, issue, category, desk } = req.body;
    
    if (!name || !issue) {
        return res.status(400).json({ message: 'Name and issue are required' });
    }

    const newComplaint = {
        id: nextId++,
        name: name,
        issue: issue,
        desk: desk || 'N/A',
        category: category || 'General',
        status: 'pending',
        date: new Date().toLocaleDateString()
    };

    complaints.push(newComplaint);
    logAction('New Ticket', `Ticket #${newComplaint.id} created by ${newComplaint.name} (Desk: ${newComplaint.desk})`);
    res.status(201).json(newComplaint);
};

exports.resolveComplaint = (req, res) => {
    const id = parseInt(req.params.id);
    const complaint = complaints.find(c => c.id === id);

    if (complaint) {
        complaint.status = 'resolved';
        logAction('Resolved', `Ticket #${id} marked as resolved`);
        res.json({ message: 'Complaint resolved', complaint });
    } else {
        res.status(404).json({ message: 'Complaint not found' });
    }
};

exports.rejectComplaint = (req, res) => {
    const id = parseInt(req.params.id);
    const complaint = complaints.find(c => c.id === id);

    if (complaint) {
        complaint.status = 'rejected';
        logAction('Rejected', `Ticket #${id} was rejected`);
        res.json({ message: 'Complaint rejected', complaint });
    } else {
        res.status(404).json({ message: 'Complaint not found' });
    }
};

exports.deleteComplaint = (req, res) => {
    const id = parseInt(req.params.id);
    const index = complaints.findIndex(c => c.id === id);

    if (index !== -1) {
        const deleted = complaints.splice(index, 1);
        logAction('Deleted', `Ticket #${id} was deleted`);
        res.json({ message: 'Complaint deleted', complaint: deleted[0] });
    } else {
        res.status(404).json({ message: 'Complaint not found' });
    }
};
