import { Router } from "express";
import { HealthRecord } from "../models/HealthRecord";

const router = Router();

// GET all health records
router.get("/", async (req, res) => {
  try {
    const records = await HealthRecord.findAll({
      order: [["createdAt", "DESC"]],
    });
    res.json(records);
  } catch (error) {
    console.error("Error fetching health records:", error);
    res.status(500).json({ error: "Failed to fetch health records" });
  }
});

// GET single record by ID
router.get("/:id", async (req, res) => {
  try {
    const record = await HealthRecord.findByPk(req.params.id);
    if (!record) {
      return res.status(404).json({ error: "Health record not found" });
    }
    res.json(record);
  } catch (error) {
    console.error("Error fetching health record:", error);
    res.status(500).json({ error: "Failed to fetch health record" });
  }
});

// POST create record
router.post("/", async (req, res) => {
  try {
    const {
      id,
      studentName,
      gradeLevel,
      section,
      bloodType,
      allergies,
      medicalConditions,
      emergencyContactName,
      emergencyContactPhone,
      emergencyContactRelationship,
      immunizations,
      lastCheckup,
      notes,
    } = req.body;

    const newRecord = await HealthRecord.create({
      id: id || `health-${Date.now()}`,
      studentName,
      gradeLevel: Number(gradeLevel) || 9,
      section: section || "A",
      bloodType: bloodType || "O+",
      allergies: allergies || [],
      medicalConditions: medicalConditions || [],
      emergencyContactName: emergencyContactName || "Guardian",
      emergencyContactPhone: emergencyContactPhone || "",
      emergencyContactRelationship: emergencyContactRelationship || "Parent",
      immunizations: immunizations || [],
      lastCheckup: lastCheckup || new Date().toISOString().split("T")[0],
      notes: notes || "",
    });

    res.status(201).json(newRecord);
  } catch (error) {
    console.error("Error creating health record:", error);
    res.status(500).json({ error: "Failed to create health record" });
  }
});

// PUT update record
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const record = await HealthRecord.findByPk(id);
    if (!record) {
      return res.status(404).json({ error: "Health record not found" });
    }

    await record.update(req.body);
    res.json(record);
  } catch (error) {
    console.error("Error updating health record:", error);
    res.status(500).json({ error: "Failed to update health record" });
  }
});

// DELETE record
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const record = await HealthRecord.findByPk(id);
    if (!record) {
      return res.status(404).json({ error: "Health record not found" });
    }

    await record.destroy();
    res.json({ message: "Health record deleted successfully" });
  } catch (error) {
    console.error("Error deleting health record:", error);
    res.status(500).json({ error: "Failed to delete health record" });
  }
});

export default router;
