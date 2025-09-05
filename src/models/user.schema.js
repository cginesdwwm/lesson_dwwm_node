/*
  user.schema.js
  - Définition du schéma Mongoose pour la collection `users`.
  - Le schéma décrit les champs et leurs contraintes (type, required, unique).
  - timestamps: true ajoute automatiquement `createdAt` et `updatedAt`.
*/

import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model("User", userSchema);

export default User;
