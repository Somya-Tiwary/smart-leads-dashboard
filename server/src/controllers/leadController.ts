import { Request, Response } from "express";
import Lead from "../models/Lead";

// Create Lead
export const createLead = async (req: Request, res: Response) => {
  try {
    const { name, email, status, source } = req.body;

    const lead = await Lead.create({
      name,
      email,
      status,
      source
    });

    res.status(201).json({
      message: "Lead created successfully",
      lead
    });

  } catch (error) {
    res.status(500).json({
      message: "Server Error"
    });
  }
};

// Get All Leads with Search, Filter, Pagination, Sorting
export const getLeads = async (req: Request, res: Response) => {
  try {
    const {
      search,
      status,
      source,
      page = "1",
      limit = "5",
      sort = "latest"
    } = req.query;

    const query: any = {};

    // Search by name or email
    if (search) {
      query.$or = [
        {
          name: {
            $regex: search,
            $options: "i"
          }
        },
        {
          email: {
            $regex: search,
            $options: "i"
          }
        }
      ];
    }

    // Filter by status
    if (status) {
      query.status = status;
    }

    // Filter by source
    if (source) {
      query.source = source;
    }

    // Sorting
    const sortOption: any =
      sort === "latest"
        ? { createdAt: -1 }
        : { createdAt: 1 };

    // Pagination
    const skip =
      (Number(page) - 1) * Number(limit);

    const leads = await Lead.find(query)
      .sort(sortOption)
      .skip(skip)
      .limit(Number(limit));

    res.status(200).json(leads);

  } catch (error) {
    res.status(500).json({
      message: "Server Error"
    });
  }
};

// Get Single Lead
export const getSingleLead = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const lead = await Lead.findById(id);

    res.status(200).json(lead);

  } catch (error) {
    res.status(500).json({
      message: "Server Error"
    });
  }
};

// Update Lead Status
export const updateLeadStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const updatedLead = await Lead.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    res.status(200).json({
      message: "Lead updated successfully",
      updatedLead
    });

  } catch (error) {
    res.status(500).json({
      message: "Server Error"
    });
  }
};

// Delete Lead
export const deleteLead = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await Lead.findByIdAndDelete(id);

    res.status(200).json({
      message: "Lead deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: "Server Error"
    });
  }
};