// Example feature. Copy this file when you add a new collection.
import mongoose from "mongoose";

const thingSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    isPublished: { type: Boolean, default: false },
    // Soft delete: rows stay for history and are ignored by the partial unique index below.
    isDeleted: { type: Boolean, default: false },
  },
  { timestamps: true },
);

thingSchema.index({ name: 1 }, { unique: true, partialFilterExpression: { isDeleted: false } });

export default mongoose.model("Thing", thingSchema);
