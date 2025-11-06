const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
	// Enquiry model: public enquiries (claimed=false) and private when claimed
	const Enquiry = sequelize.define('Enquiry', {
		id: {
			type: DataTypes.INTEGER,
			autoIncrement: true,
			primaryKey: true,
		},
		name: {
			type: DataTypes.STRING,
			allowNull: false,
		},
		email: {
			type: DataTypes.STRING,
			allowNull: false,
			validate: { isEmail: true },
		},
		courseInterest: {
			type: DataTypes.STRING,
			allowNull: true,
		},
		claimed: {
			type: DataTypes.BOOLEAN,
			defaultValue: false,
		},
		counselorId: {
			type: DataTypes.INTEGER,
			allowNull: true,
		},
	}, {
		tableName: 'enquiries',
		timestamps: true,
	});

	return Enquiry;
};