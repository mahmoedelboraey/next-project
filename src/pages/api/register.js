import dbconnected from "@/pages/lib/mongodb";
import UserAuth from "@/pages/models/UserAuth";
import bcrypt from "bcryptjs";

export default async function handler(req, res) {
  if (req.method !== "POST")
    return res.status(405).json({ message: "Method not allowed" });

  await dbconnected();

  const { name, email, password } = req.body;

  if (!name || !email || !password)
    return res.status(400).json({ message: "All fields are required" });

  const existing = await UserAuth.findOne({ email });
  if (existing)
    return res.status(400).json({ message: "Email already registered" });

  const hashed = await bcrypt.hash(password, 10);
  const user = await UserAuth.create({ name, email, password: hashed });

  return res.status(201).json({ message: "User created", user });
}