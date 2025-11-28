import { v4 as uuidv4 } from "uuid";
import QRCode from "qrcode";
import SharedInfo from "../models/SharedInfo.js";
import Doctor from "../models/Doctor.js";
import Patient from "../models/Patient.js";

export const generateShare = async (req, res) => {
  try {
    const { userId, userType } = req.body;

    let user;

    if (userType === "doctor") {
      user = await Doctor.findById(userId).select("-password");
    } else if (userType === "patient") {
      user = await Patient.findById(userId).select("-password");
    } else {
      return res.status(400).json({ message: "Invalid user type" });
    }

    if (!user) return res.status(404).json({ message: "User not found" });

    // Generate unique share ID
    const shareId = uuidv4();

    // Save shareable data in DB
    await SharedInfo.create({
      shareId,
      userType,
      data: user
    });

    // Create shareable link
    const shareLink = `${process.env.BASE_URL}/api/share/${shareId}`;

    // Generate QR code
    const qrCode = await QRCode.toDataURL(shareLink);

    res.json({
      message: "Share link & QR generated",
      shareId,
      shareLink,
      qrCode
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


export const getSharedInfo = async (req, res) => {
  try {
    const { shareId } = req.params;

    const shared = await SharedInfo.findOne({ shareId });

    if (!shared) {
      return res.status(404).json({ message: "Invalid or expired link" });
    }

    res.json({
      message: "Shared information loaded",
      userType: shared.userType,
      data: shared.data
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
