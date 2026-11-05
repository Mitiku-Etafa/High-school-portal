import { Router } from "express";
import { BusRoute, BusAssignment } from "../models/Transportation";

const router = Router();

// ========================
// Bus Routes
// ========================

// GET all routes
router.get("/routes", async (req, res) => {
  try {
    const routes = await BusRoute.findAll({
      order: [["createdAt", "DESC"]],
    });
    const sanitized = routes.map((r: any) => {
      const data = typeof r.toJSON === "function" ? r.toJSON() : { ...r };
      let stops = data.stops;
      if (typeof stops === "string") {
        try {
          stops = JSON.parse(stops);
        } catch {
          stops = [];
        }
      }
      data.stops = Array.isArray(stops) ? stops : [];
      return data;
    });
    res.json(sanitized);
  } catch (error) {
    console.error("Error fetching bus routes:", error);
    res.status(500).json({ error: "Failed to fetch bus routes" });
  }
});

// POST create route
router.post("/routes", async (req, res) => {
  try {
    const { id, name, routeNumber, driverName, driverPhone, capacity, currentStudents, stops, fee, status } = req.body;
    const newRoute = await BusRoute.create({
      id: id || `route-${Date.now()}`,
      name,
      routeNumber,
      driverName,
      driverPhone,
      capacity: Number(capacity) || 40,
      currentStudents: Number(currentStudents) || 0,
      stops: stops || [],
      fee: Number(fee) || 0,
      status: status || "Active",
    });
    res.status(201).json(newRoute);
  } catch (error) {
    console.error("Error creating bus route:", error);
    res.status(500).json({ error: "Failed to create bus route" });
  }
});

// PUT update route
router.put("/routes/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const route = await BusRoute.findByPk(id);
    if (!route) {
      return res.status(404).json({ error: "Route not found" });
    }

    await route.update(req.body);
    res.json(route);
  } catch (error) {
    console.error("Error updating bus route:", error);
    res.status(500).json({ error: "Failed to update bus route" });
  }
});

// DELETE route
router.delete("/routes/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const route = await BusRoute.findByPk(id);
    if (!route) {
      return res.status(404).json({ error: "Route not found" });
    }

    await route.destroy();
    res.json({ message: "Route deleted successfully" });
  } catch (error) {
    console.error("Error deleting bus route:", error);
    res.status(500).json({ error: "Failed to delete bus route" });
  }
});

// ========================
// Bus Assignments
// ========================

// GET all assignments
router.get("/assignments", async (req, res) => {
  try {
    const assignments = await BusAssignment.findAll({
      order: [["createdAt", "DESC"]],
    });
    res.json(assignments);
  } catch (error) {
    console.error("Error fetching bus assignments:", error);
    res.status(500).json({ error: "Failed to fetch bus assignments" });
  }
});

// POST create assignment
router.post("/assignments", async (req, res) => {
  try {
    const { id, studentName, gradeLevel, section, routeId, routeName, stopId, stopName, feePaid, assignmentDate } = req.body;
    const newAssignment = await BusAssignment.create({
      id: id || `assign-${Date.now()}`,
      studentName,
      gradeLevel: Number(gradeLevel) || 9,
      section,
      routeId,
      routeName,
      stopId,
      stopName,
      feePaid: Boolean(feePaid),
      assignmentDate: assignmentDate || new Date().toISOString().split("T")[0],
    });

    // Optionally increment currentStudents in the associated route
    if (routeId) {
      const route = await BusRoute.findByPk(routeId);
      if (route) {
        await route.increment("currentStudents");
      }
    }

    res.status(201).json(newAssignment);
  } catch (error) {
    console.error("Error creating bus assignment:", error);
    res.status(500).json({ error: "Failed to create bus assignment" });
  }
});

// PUT update assignment
router.put("/assignments/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const assignment = await BusAssignment.findByPk(id);
    if (!assignment) {
      return res.status(404).json({ error: "Assignment not found" });
    }

    await assignment.update(req.body);
    res.json(assignment);
  } catch (error) {
    console.error("Error updating bus assignment:", error);
    res.status(500).json({ error: "Failed to update bus assignment" });
  }
});

// DELETE assignment
router.delete("/assignments/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const assignment = await BusAssignment.findByPk(id);
    if (!assignment) {
      return res.status(404).json({ error: "Assignment not found" });
    }

    const routeId = assignment.routeId;
    await assignment.destroy();

    // Decrement student count on the route if greater than 0
    if (routeId) {
      const route = await BusRoute.findByPk(routeId);
      if (route && route.currentStudents > 0) {
        await route.decrement("currentStudents");
      }
    }

    res.json({ message: "Assignment deleted successfully" });
  } catch (error) {
    console.error("Error deleting bus assignment:", error);
    res.status(500).json({ error: "Failed to delete bus assignment" });
  }
});

export default router;
