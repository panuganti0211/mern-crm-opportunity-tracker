import mongoose from 'mongoose';

const opportunitySchema = new mongoose.Schema(
  {
    customerName: { type: String, required: true, trim: true },
    contactName: { type: String, required: true, trim: true },
    contactEmail: { type: String, required: true, trim: true, lowercase: true },
    contactPhone: { type: String, required: true, trim: true },
    requirement: { type: String, required: true, trim: true },
    estimatedValue: { type: Number, required: true, min: 0 },
    stage: {
      type: String,
      required: true,
      enum: ['New', 'Contacted', 'Qualified', 'Proposal Sent', 'Won', 'Lost'],
      default: 'New',
    },
    priority: {
      type: String,
      required: true,
      enum: ['Low', 'Medium', 'High'],
      default: 'Medium',
    },
    nextFollowUpDate: { type: Date, required: true },
    notes: { type: String, trim: true },
    owner: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
  },
  {
    timestamps: true,
  }
);

const Opportunity = mongoose.model('Opportunity', opportunitySchema);
export default Opportunity;
