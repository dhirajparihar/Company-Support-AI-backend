import mongoose from "mongoose";

const companySchema = new mongoose.Schema(
    {
        name: { type: String, index: true },
        website: String,
        email: String,
        phone: String,
        address: String,
        hasAI: String,
        aiType: String,

    },
    { timestamps: true }
)

export default mongoose.model("Company", companySchema);
