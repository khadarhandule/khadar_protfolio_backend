import { Request, Response } from "express";
import Profile from "../models/Profile";

export const createProfile = async (req: Request, res: Response) => {
  try {
    const profile = await Profile.create(req.body);
    return res.status(201).json(profile);
  } catch (error) {
    return res.status(500).json({ message: "Error creating profile", error });
  }
};

export const getProfiles = async (_req: Request, res: Response) => {
  try {
    const profiles = await Profile.findAll();
    return res.status(200).json(profiles);
  } catch (error) {
    return res.status(500).json({ message: "Error fetching profiles", error });
  }
};

export const getProfileById = async (req: Request, res: Response) => {
  try {
    const profile = await Profile.findByPk(req.params.id);

    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }

    return res.status(200).json(profile);
  } catch (error) {
    return res.status(500).json({ message: "Error fetching profile", error });
  }
};

export const updateProfile = async (req: Request, res: Response) => {
  try {
    const profile = await Profile.findByPk(req.params.id);

    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }

    await profile.update(req.body);
    return res.status(200).json(profile);
  } catch (error) {
    return res.status(500).json({ message: "Error updating profile", error });
  }
};

export const deleteProfile = async (req: Request, res: Response) => {
  try {
    const profile = await Profile.findByPk(req.params.id);

    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }

    await profile.destroy();
    return res.status(200).json({ message: "Profile deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Error deleting profile", error });
  }
};
