import Patient from "../models/Patient.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const patientSignup = async (req, res) => {
    try {
        const { name, age, email, password } = req.body;

        const exists = await Patient.findOne({ email });
        if (exists) return res.status(400).json({ message: "Patient already exists" });

        const hashedPass = await bcrypt.hash(password, 10);

        const patient = await Patient.create({
            name,
            age,
            email,
            password: hashedPass
        });

        res.json({
            message: "Patient registered successfully",
            patient
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


export const patientLogin = async (req, res) => {
    try {
        const { email, password } = req.body;

        const patient = await Patient.findOne({ email });
        if (!patient) return res.status(404).json({ message: "Patient not found" });

        const isMatch = await bcrypt.compare(password, patient.password);
        if (!isMatch) return res.status(400).json({ message: "Invalid password" });

        const token = jwt.sign(
            { id: patient._id, role: "patient" },
            process.env.JWT_SECRET
        );

        res.json({
            message: "Login successful",
            token,
            patient
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
