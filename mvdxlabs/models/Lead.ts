import mongoose, { Schema, models, model } from "mongoose";

const LeadSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    service: { type: String, default: "Full-Stack Web App" },
    budget: { type: String },
    message: { type: String, required: true },
  },
  { timestamps: true }
);

const Lead = models.Lead || model("Lead", LeadSchema);
export default Lead;