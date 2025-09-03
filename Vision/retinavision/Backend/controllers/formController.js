const PatientForm = require('../models/PatientForm');

exports.submitForm = async (req, res) => {
  try {
    const formData = req.body;
    const savedForm = await PatientForm.create(formData);
    res.status(201).json({ message: 'Form submitted successfully', formId: savedForm._id });
  } catch (err) {
    res.status(500).json({ error: 'Form submission failed' });
  }
};
