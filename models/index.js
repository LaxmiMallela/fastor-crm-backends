const sequelize = require('../config/database');
const EmployeeModel = require('./employee');
const EnquiryModel = require('./enquiry');

const Employee = EmployeeModel(sequelize);
const Enquiry = EnquiryModel(sequelize);

// Relations
Employee.hasMany(Enquiry, { foreignKey: 'counselorId' });
Enquiry.belongsTo(Employee, { foreignKey: 'counselorId' });

sequelize.sync({ alter: true })
  .then(() => console.log('Database synced successfully'))
  .catch(err => console.error('DB sync error:', err));

module.exports = { sequelize, Employee, Enquiry };
