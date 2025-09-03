const mongoose = require('mongoose');

const PatientFormSchema = new mongoose.Schema({
  fullName: String,
  age: Number,
  gender: String,
  contactNumber: String,
  email: String,
  address: String,
  eyeConditions: String,
  previousSurgeries: String,
  familyHistory: String,
  currentMedications: String,
  aiResult: String,
  doctorDiagnosis: String,
  severityLevel: String,
  followUpDate: String,
  prescription: String,
  observations: String,
  recommendedActions: String,
}, { timestamps: true });

// Explicitly bind to 'patientsforms' collection
module.exports = mongoose.model('PatientForm', PatientFormSchema, 'patientsforms');
