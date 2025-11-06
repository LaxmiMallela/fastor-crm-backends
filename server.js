const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors'); // <-- import cors

dotenv.config();

const { sequelize } = require('./models');
const employeeRoutes = require('./routes/employeeRoutes');
const enquiryRoutes = require('./routes/enquiryRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS
app.use(cors()); // <-- add this line

// Middleware to parse JSON and form data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/employees', employeeRoutes);
app.use('/api/enquiries', enquiryRoutes);

// Test route
app.get('/', (req, res) => res.send('CRM API is running.'));

(async () => {
  try {
    await sequelize.sync();
    app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
  } catch (err) {
    console.error('❌ Failed to start server:', err);
    process.exit(1);
  }
})();
