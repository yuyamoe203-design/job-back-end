const mongoose = require("mongoose");
const { Schema } = mongoose;

const userSchema = new Schema(
  {
    name: { type: String },
    email: { type: String },
    password: { type: String },
    role: { type: String },
    profilepath: { type: String },
    status: { type: String, default: "active" },

    companyname: { type: String },
    companydescription: { type: String },
    companylogo: { type: String },
  },
  { timestamps: true },
);

const User = mongoose.model("User", userSchema);

module.exports = User;
