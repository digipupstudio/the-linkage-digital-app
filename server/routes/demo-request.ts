import { RequestHandler } from "express";

export interface DemoRequest {
  businessName: string;
  ownerName?: string;
  email: string;
  phone: string;
  address?: string;
  logo?: string;
  colors: string;
  services: string[];
  socialLinks?: string;
  previousWebsite?: string;
}

export interface DemoRequestResponse {
  success: boolean;
  message: string;
  demoId?: string;
}

export const handleDemoRequest: RequestHandler = (req, res) => {
  try {
    const data: DemoRequest = req.body;

    // Basic validation
    if (!data.businessName || !data.email || !data.phone) {
      res.status(400).json({
        success: false,
        message: "Missing required fields",
      });
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      res.status(400).json({
        success: false,
        message: "Invalid email address",
      });
      return;
    }

    // Color and service validation
    if (!data.colors || !data.colors.trim()) {
      res.status(400).json({
        success: false,
        message: "Color preferences are required",
      });
      return;
    }

    if (!data.services || data.services.length === 0) {
      res.status(400).json({
        success: false,
        message: "At least one service must be selected",
      });
      return;
    }

    // Generate a demo ID
    const demoId = `DEMO_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    // TODO: In production, you would:
    // 1. Save this to a database
    // 2. Send a confirmation email to the user
    // 3. Trigger a workflow to generate the demo website
    // 4. Schedule sending the demo link in 1-24 hours

    console.log("Demo request received:", {
      demoId,
      businessName: data.businessName,
      email: data.email,
      timestamp: new Date().toISOString(),
    });

    res.status(200).json({
      success: true,
      message: "Demo request submitted successfully. You'll receive your demo link within 1-24 hours.",
      demoId,
    });
  } catch (error) {
    console.error("Error processing demo request:", error);
    res.status(500).json({
      success: false,
      message: "Failed to process demo request. Please try again.",
    });
  }
};
