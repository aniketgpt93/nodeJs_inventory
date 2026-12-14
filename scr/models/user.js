import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
   name: { type: String, required: true, trim: true, minlength: 2, maxlength: 100 },
   email: { type: String, required: true, unique: true, lowercase: true, trim: true },
   password: { type: String, required: true, select: false },
   role: { type: String, enum: ["customer", "vendor", "admin"], default: "customer", required: true },
}, { timestamps: true });

const UserModel = mongoose.model("User", userSchema);
export default UserModel;