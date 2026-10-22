import { Router } from "express";
import jwt from "jsonwebtoken";

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key-change-in-production";

interface AnnouncementData {
  id?: number;
  senderId: string;
  senderType: "admin" | "teacher";
  title: string;
  content: string;
  type: string;
  audience: string;
  targetUserIds?: string[];
  isRead?: string[];
  createdAt?: string;
  updatedAt?: string;
}

let inMemoryAnnouncements: AnnouncementData[] = [];
let inMemoryIdCounter = 1;

const initializeInMemoryData = () => {
  if (inMemoryAnnouncements.length === 0) {
    const now = new Date();
    inMemoryAnnouncements = [
      {
        id: inMemoryIdCounter++,
        senderId: "admin-1",
        senderType: "admin",
        title: "Welcome to the 2026/27 Academic Year!",
        content: "We are excited to welcome all students, teachers, and parents to another great academic year. Please review the academic calendar and ensure all registration materials are submitted by the end of the first week.",
        type: "registration",
        audience: "all",
        targetUserIds: [],
        isRead: [],
        createdAt: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: inMemoryIdCounter++,
        senderId: "admin-1",
        senderType: "admin",
        title: "Parent-Teacher Conference - Save the Date",
        content: "Our first Parent-Teacher conference will be held on Friday, October 2nd from 2:00 PM to 6:00 PM. This is a great opportunity to discuss your child's progress with their teachers. Light refreshments will be served in the main hall.",
        type: "parent_meeting",
        audience: "parents",
        targetUserIds: [],
        isRead: [],
        createdAt: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: inMemoryIdCounter++,
        senderId: "teacher-1",
        senderType: "teacher",
        title: "Midterm Examinations Schedule Posted",
        content: "The midterm examination schedule for Grades 9-12 has been posted. Please review the timetable carefully and ensure you are in the correct examination room 15 minutes before each exam. Remember to bring your student ID card.",
        type: "student_meeting",
        audience: "students",
        targetUserIds: [],
        isRead: [],
        createdAt: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: inMemoryIdCounter++,
        senderId: "admin-1",
        senderType: "admin",
        title: "All Staff Meeting - Monday Morning",
        content: "There will be an all-teachers and staff meeting this coming Monday morning at 7:30 AM in the conference room. Agenda includes academic calendar review, student support initiatives, and extracurricular activity planning. Attendance is mandatory.",
        type: "teacher_meeting",
        audience: "teachers",
        targetUserIds: [],
        isRead: [],
        createdAt: new Date(now.getTime() - 12 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(now.getTime() - 12 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: inMemoryIdCounter++,
        senderId: "teacher-1",
        senderType: "teacher",
        title: "Important: Grade 12 Chemistry Lab Tomorrow",
        content: "This is a reminder for all Grade 12 students that our Chemistry practical lab is scheduled for tomorrow. Please wear appropriate lab attire and bring your lab notebooks. The lab session will be held in Science Lab 4 from 9:00 AM to 11:00 AM.",
        type: "other",
        audience: "specific_student",
        targetUserIds: ["student-1"],
        isRead: [],
        createdAt: new Date(now.getTime() - 2 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(now.getTime() - 2 * 60 * 60 * 1000).toISOString(),
      },
    ];
  }
};

initializeInMemoryData();

const verifyAuth = (req: any, res: any, next: any) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({ error: "Unauthorized - no token" });
    }
    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ error: "Unauthorized - invalid token" });
  }
};

const isAdminOrTeacher = (role: string) =>
  role === "admin" || role === "teacher";

const safeDBOperation = async <T,>(
  dbOperation: (Model: any) => Promise<T>,
  fallbackOperation: () => T
): Promise<T> => {
  try {
    const { AnnouncementModel } = await import("../models/Announcement");
    return await dbOperation(AnnouncementModel);
  } catch (dbError: any) {
    console.warn("Database unavailable for announcements, using in-memory storage:", dbError?.message || dbError);
    return fallbackOperation();
  }
};

router.post("/", verifyAuth, async (req: any, res) => {
  try {
    const { userId, role } = req.user;
    if (!isAdminOrTeacher(role)) {
      return res.status(403).json({ error: "Only admins and teachers can create announcements" });
    }

    const payload = { ...req.body };
    payload.senderId = userId;
    payload.senderType = role === "admin" ? "admin" : "teacher";

    if (!payload.title || !payload.content || !payload.type || !payload.audience) {
      return res.status(400).json({ error: "Missing required fields (title, content, type, audience)" });
    }

    const result = await safeDBOperation(
      async (AnnouncementModel) => await AnnouncementModel.create(payload),
      () => {
        const newAnnouncement: AnnouncementData = {
          ...payload,
          id: inMemoryIdCounter++,
          targetUserIds: payload.targetUserIds || [],
          isRead: [],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        inMemoryAnnouncements.unshift(newAnnouncement);
        return newAnnouncement;
      }
    );

    res.status(201).json(result);
  } catch (error) {
    console.error("Create announcement error:", error);
    res.status(500).json({ error: "Failed to create announcement" });
  }
});

router.get("/", verifyAuth, async (req, res) => {
  try {
    const result = await safeDBOperation(
      async (AnnouncementModel) => await AnnouncementModel.getAll(),
      () => {
        return [...inMemoryAnnouncements].sort((a, b) =>
          new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
        );
      }
    );
    res.json(result);
  } catch (error) {
    console.error("Get announcements error:", error);
    res.status(500).json({ error: "Failed to fetch announcements" });
  }
});

router.get("/:id", verifyAuth, async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const result = await safeDBOperation(
      async (AnnouncementModel) => await AnnouncementModel.getById(id),
      () => inMemoryAnnouncements.find(a => a.id === id) || null
    );
    if (!result) {
      return res.status(404).json({ error: "Announcement not found" });
    }
    res.json(result);
  } catch (error) {
    console.error("Get announcement error:", error);
    res.status(500).json({ error: "Failed to fetch announcement" });
  }
});

router.get("/sender/:senderId", verifyAuth, async (req: any, res) => {
  try {
    const { userId, role } = req.user;
    const senderId = req.params.senderId;
    if (role !== "admin" && senderId !== userId) {
      return res.status(403).json({ error: "Forbidden: cannot view other senders' announcements" });
    }

    const result = await safeDBOperation(
      async (AnnouncementModel) => await AnnouncementModel.getBySender(senderId),
      () => {
        return inMemoryAnnouncements
          .filter(a => a.senderId === senderId)
          .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
      }
    );
    res.json(result);
  } catch (error) {
    console.error("Get sender announcements error:", error);
    res.status(500).json({ error: "Failed to fetch announcements" });
  }
});

router.get("/user/:userId/:userType", verifyAuth, async (req: any, res) => {
  try {
    const { userId: requesterId, role: requesterRole } = req.user;
    const { userId, userType } = req.params;

    if (!["student", "parent", "teacher", "admin"].includes(userType)) {
      return res.status(400).json({ error: "Invalid user type" });
    }

    if (requesterRole !== "admin" && requesterId !== userId) {
      return res.status(403).json({ error: "Forbidden: cannot view another user's announcements" });
    }

    const result = await safeDBOperation(
      async (AnnouncementModel) => await AnnouncementModel.getForUser(userId, userType as any),
      () => {
        return inMemoryAnnouncements
          .filter(a => {
            if (a.audience === "all") return true;
            if (userType === "student" && a.audience === "students") return true;
            if (userType === "student" && a.audience === "specific_student" && a.targetUserIds?.includes(userId)) return true;
            if (userType === "parent" && a.audience === "parents") return true;
            if (userType === "teacher" && a.audience === "teachers") return true;
            if (userType === "admin" && a.audience === "admins") return true;
            return false;
          })
          .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
      }
    );
    res.json(result);
  } catch (error) {
    console.error("Get user announcements error:", error);
    res.status(500).json({ error: "Failed to fetch announcements" });
  }
});

router.put("/:id", verifyAuth, async (req: any, res) => {
  try {
    const { userId, role } = req.user;
    const id = parseInt(req.params.id);

    const existing: any = await safeDBOperation(
      async (AnnouncementModel) => await AnnouncementModel.getById(id),
      () => inMemoryAnnouncements.find(a => a.id === id) || null
    );

    if (!existing) {
      return res.status(404).json({ error: "Announcement not found" });
    }
    if (role !== "admin" && existing.senderId !== userId) {
      return res.status(403).json({ error: "Forbidden: you can only edit your own announcements" });
    }

    const payload = { ...req.body };
    delete payload.senderId;
    delete payload.senderType;

    const result = await safeDBOperation(
      async (AnnouncementModel) => await AnnouncementModel.update(id, payload),
      () => {
        const idx = inMemoryAnnouncements.findIndex(a => a.id === id);
        if (idx === -1) return null;
        inMemoryAnnouncements[idx] = {
          ...inMemoryAnnouncements[idx],
          ...payload,
          updatedAt: new Date().toISOString(),
        };
        return inMemoryAnnouncements[idx];
      }
    );

    if (!result) {
      return res.status(404).json({ error: "Announcement not found" });
    }
    res.json(result);
  } catch (error) {
    console.error("Update announcement error:", error);
    res.status(500).json({ error: "Failed to update announcement" });
  }
});

router.delete("/:id", verifyAuth, async (req: any, res) => {
  try {
    const { userId, role } = req.user;
    const id = parseInt(req.params.id);

    const existing: any = await safeDBOperation(
      async (AnnouncementModel) => await AnnouncementModel.getById(id),
      () => inMemoryAnnouncements.find(a => a.id === id) || null
    );

    if (!existing) {
      return res.status(404).json({ error: "Announcement not found" });
    }
    if (role !== "admin" && existing.senderId !== userId) {
      return res.status(403).json({ error: "Forbidden: you can only delete your own announcements" });
    }

    const result = await safeDBOperation(
      async (AnnouncementModel) => await AnnouncementModel.delete(id),
      () => {
        const idx = inMemoryAnnouncements.findIndex(a => a.id === id);
        if (idx === -1) return false;
        inMemoryAnnouncements.splice(idx, 1);
        return true;
      }
    );

    if (!result) {
      return res.status(404).json({ error: "Announcement not found" });
    }
    res.json({ message: "Announcement deleted successfully" });
  } catch (error) {
    console.error("Delete announcement error:", error);
    res.status(500).json({ error: "Failed to delete announcement" });
  }
});

router.post("/:id/read/:userId", verifyAuth, async (req: any, res) => {
  try {
    const { userId: requesterId, role } = req.user;
    const id = parseInt(req.params.id);
    const markUserId = req.params.userId;

    if (role !== "admin" && requesterId !== markUserId) {
      return res.status(403).json({ error: "Forbidden" });
    }

    const result = await safeDBOperation(
      async (AnnouncementModel) => await AnnouncementModel.markAsRead(id, markUserId),
      () => {
        const idx = inMemoryAnnouncements.findIndex(a => a.id === id);
        if (idx === -1) return null;
        const isRead = inMemoryAnnouncements[idx].isRead || [];
        if (!isRead.includes(markUserId)) {
          isRead.push(markUserId);
          inMemoryAnnouncements[idx] = {
            ...inMemoryAnnouncements[idx],
            isRead,
            updatedAt: new Date().toISOString(),
          };
        }
        return inMemoryAnnouncements[idx];
      }
    );

    if (!result) {
      return res.status(404).json({ error: "Announcement not found" });
    }
    res.json(result);
  } catch (error) {
    console.error("Mark read announcement error:", error);
    res.status(500).json({ error: "Failed to mark announcement as read" });
  }
});

export default router;
