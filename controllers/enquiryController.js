const { Enquiry } = require('../models');

// Public submission (no auth)
const submitPublic = async (req, res) => {
	try {
		const { name, email, courseInterest } = req.body;
		if (!name || !email) return res.status(400).json({ message: 'Name and email required' });

		const enquiry = await Enquiry.create({
			name,
			email,
			courseInterest: courseInterest || null,
			claimed: false,
			counselorId: null,
		});

		return res.status(201).json({ message: 'Enquiry submitted', enquiry: { id: enquiry.id } });
	} catch (err) {
		return res.status(500).json({ message: 'Server error', error: err.message });
	}
};

// Get unclaimed public enquiries (protected)
const getPublicEnquiries = async (req, res) => {
	try {
		const enquiries = await Enquiry.findAll({
			where: { claimed: false },
			order: [['createdAt', 'DESC']],
		});
		return res.status(200).json({ enquiries });
	} catch (err) {
		return res.status(500).json({ message: 'Server error', error: err.message });
	}
};

// Get enquiries claimed by logged-in user (protected)
const getPrivateEnquiries = async (req, res) => {
	try {
		const counselorId = req.user;
		const enquiries = await Enquiry.findAll({
			where: { counselorId },
			order: [['createdAt', 'DESC']],
		});
		return res.status(200).json({ enquiries });
	} catch (err) {
		return res.status(500).json({ message: 'Server error', error: err.message });
	}
};

// Claim a lead (protected)
const claimLead = async (req, res) => {
	try {
		const id = req.params.id;
		const counselorId = req.user;

		const enquiry = await Enquiry.findByPk(id);
		if (!enquiry) return res.status(404).json({ message: 'Enquiry not found' });

		if (enquiry.claimed === true) {
			return res.status(409).json({ message: 'This lead has already been claimed.' });
		}

		enquiry.claimed = true;
		enquiry.counselorId = counselorId;
		await enquiry.save();

		return res.status(200).json({ message: 'Lead claimed successfully', enquiry });
	} catch (err) {
		return res.status(500).json({ message: 'Server error', error: err.message });
	}
};

module.exports = {
	submitPublic,
	getPublicEnquiries,
	getPrivateEnquiries,
	claimLead,
};
