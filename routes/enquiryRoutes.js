const express = require('express');
const router = express.Router();
const {
	submitPublic,
	getPublicEnquiries,
	getPrivateEnquiries,
	claimLead,
} = require('../controllers/enquiryController');

const protect = require('../middlewares/auth');

// Public route — anyone can submit an enquiry
router.post('/submit', submitPublic);

// Protected routes — only logged-in users with a valid token
router.get('/public', protect, getPublicEnquiries);
router.get('/private', protect, getPrivateEnquiries);
router.put('/claim/:id', protect, claimLead);

module.exports = router;
