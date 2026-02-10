const express = require('express');
const router = express.Router();
const complaintController = require('../controllers/complaint.controller');
const authMiddleware = require('../middleware/auth.middleware');


// Public Routes
router.get('/complaints', complaintController.getAllComplaints);
router.get('/history', complaintController.getHistory);
router.post('/complaints', complaintController.createComplaint);
router.get('/complaints/:id', complaintController.getComplaintById); // Keeping this for completeness

router.put('/complaints/:id/resolve', authMiddleware, complaintController.resolveComplaint);
router.put('/complaints/:id/reject', authMiddleware, complaintController.rejectComplaint); // Kept for UI
router.delete('/complaints/:id', authMiddleware, complaintController.deleteComplaint);

module.exports = router;
