import mongoose from "mongoose";

export interface ILead extends mongoose.Document {
  name: string;
  email: string;
  status: "New" | "Contacted" | "Qualified" | "Lost";
  source: "Website" | "Instagram" | "Referral";
}

const leadSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },

    email: {
      type: String,
      required: true
    },

    status: {
      type: String,
      enum: ["New", "Contacted", "Qualified", "Lost"],
      default: "New"
    },

    source: {
      type: String,
      enum: ["Website", "Instagram", "Referral"],
      required: true
    }
  },
  {
    timestamps: true
  }
);

const Lead = mongoose.model<ILead>("Lead", leadSchema);

export default Lead;