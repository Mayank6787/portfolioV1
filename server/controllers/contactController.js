import { Contact } from "../models/Contact.js";
import { sendConfirmationEmail } from "../utils/sendConfirmationEmail.js";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * POST /api/contact
 * Validates and persists a contact form inquiry to MongoDB.
 */
export const submitContact = async (req, res, next) => {
  try {
    const rawName =
      typeof req.body?.name === "string" ? req.body.name.trim() : "";
    const rawEmail =
      typeof req.body?.email === "string"
        ? req.body.email.trim().toLowerCase()
        : "";
    const rawMessage =
      typeof req.body?.message === "string" ? req.body.message.trim() : "";

    const errors = {};

    if (!rawName || rawName.length < 2) {
      errors.name = "Please enter your name (at least 2 characters).";
    } else if (rawName.length > 100) {
      errors.name = "Name cannot exceed 100 characters.";
    }

    if (!rawEmail || !EMAIL_REGEX.test(rawEmail)) {
      errors.email = "Please enter a valid email address.";
    }

    if (!rawMessage || rawMessage.length < 10) {
      errors.message = "Please enter a message (at least 10 characters).";
    } else if (rawMessage.length > 2000) {
      errors.message = "Message cannot exceed 2000 characters.";
    }

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({
        success: false,
        message: "Validation failed. Please check the highlighted fields.",
        errors,
      });
    }

    const contact = await Contact.create({
      name: rawName,
      email: rawEmail,
      message: rawMessage,
      ipAddress: req.ip || null,
    });

    // Send confirmation email without failing the request if email delivery errors
    sendConfirmationEmail({ name: rawName, email: rawEmail }).catch((err) => {
      console.error("[Email Error]", err.message);
    });

    return res.status(201).json({
      success: true,
      message: "Message received. Thank you for reaching out.",
      data: {
        id: contact._id,
        createdAt: contact.createdAt,
      },
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      const fieldErrors = Object.fromEntries(
        Object.entries(error.errors).map(([field, detail]) => [
          field,
          detail.message,
        ]),
      );
      return res.status(400).json({
        success: false,
        message: "Validation failed.",
        errors: fieldErrors,
      });
    }
    return next(error);
  }
};
