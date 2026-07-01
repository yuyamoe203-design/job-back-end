const mongoose = require("mongoose");
const { Schema } = mongoose;

const adminSchema = new Schema(
  {
    name: { type: String },

    email: { type: String },

    password: { type: String },

    role: { type: String },

    profilepath: { type: String },
  },
  { timestamps: true },
);

const Admin = mongoose.model("Admin", adminSchema);

module.exports = Admin;
