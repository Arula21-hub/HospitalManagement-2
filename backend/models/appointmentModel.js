import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema({
  patientName: String,
  doctorName: String,
  date: Date,
  reason: String,
});

const Appointment = mongoose.model("Appointment", appointmentSchema);
export default Appointment;
