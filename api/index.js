var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});

// app.ts
import dotenv3 from "dotenv";
import express from "express";
import cors from "cors";

// backend/config/swagger.ts
var swaggerSpec;
var fallbackSpec = {
  openapi: "3.0.0",
  info: {
    title: "High School Management API",
    version: "1.0.0",
    description: "API documentation for the core infrastructure"
  },
  paths: {}
};
try {
  const swaggerJsdoc = __require("swagger-jsdoc");
  const options = {
    definition: fallbackSpec.info,
    apis: ["./server.ts", "./backend/routes/*.ts"]
  };
  swaggerSpec = swaggerJsdoc(options);
} catch (e) {
  swaggerSpec = fallbackSpec;
}

// app.ts
import swaggerUi from "swagger-ui-express";

// backend/models/Admin.ts
import { createRequire } from "node:module";

// backend/config/mysql.ts
import dotenv from "dotenv";
import mysql2 from "mysql2";
import { Sequelize } from "sequelize";
dotenv.config();
var databaseUrl = process.env.DATABASE_URL;
var sequelize;
var commonOptions = {
  dialect: "mysql",
  dialectModule: mysql2,
  logging: false,
  pool: {
    max: 5,
    min: 0,
    acquire: 3e4,
    idle: 1e4
  },
  dialectOptions: {
    connectTimeout: 6e4
  }
};
if (databaseUrl) {
  sequelize = new Sequelize(databaseUrl, commonOptions);
} else {
  sequelize = new Sequelize(
    process.env.DB_NAME || "gradeportal",
    process.env.DB_USER || "root",
    process.env.DB_PASSWORD || "",
    {
      ...commonOptions,
      host: process.env.DB_HOST || "localhost",
      port: parseInt(process.env.DB_PORT || "3306", 10)
    }
  );
}

// backend/models/Admin.ts
var require2 = createRequire(import.meta.url);
var { DataTypes, Model } = require2("sequelize");
var Admin = class extends Model {
};
Admin.init(
  {
    id: {
      type: DataTypes.STRING,
      primaryKey: true
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false
    },
    displayName: {
      type: DataTypes.STRING,
      allowNull: true
    },
    lastLogin: {
      type: DataTypes.STRING,
      allowNull: true
    }
  },
  {
    sequelize,
    modelName: "Admin",
    tableName: "admins",
    timestamps: true
  }
);
var AdminModel = {
  getById: async (id) => {
    return await Admin.findByPk(id);
  },
  getByEmail: async (email) => {
    return await Admin.findOne({ where: { email } });
  }
};

// backend/models/AdminPreference.ts
import { createRequire as createRequire2 } from "node:module";
var require3 = createRequire2(import.meta.url);
var { DataTypes: DataTypes2, Model: Model2 } = require3("sequelize");
var AdminPreference = class extends Model2 {
};
AdminPreference.init(
  {
    adminId: {
      type: DataTypes2.STRING,
      primaryKey: true
    },
    theme: {
      type: DataTypes2.STRING,
      allowNull: false,
      defaultValue: "light"
    },
    notificationsEnabled: {
      type: DataTypes2.BOOLEAN,
      allowNull: false,
      defaultValue: true
    },
    dashboardLayout: {
      type: DataTypes2.JSON,
      allowNull: true
    }
  },
  {
    sequelize,
    modelName: "AdminPreference",
    tableName: "adminPreferences",
    timestamps: true
  }
);
var AdminPreferenceModel = {
  get: async (adminId) => {
    return await AdminPreference.findByPk(adminId);
  },
  save: async (pref) => {
    await AdminPreference.upsert(pref);
  }
};

// backend/models/Alert.ts
import { createRequire as createRequire3 } from "node:module";
var require4 = createRequire3(import.meta.url);
var { DataTypes: DataTypes3, Model: Model3, Op } = require4("sequelize");
var Alert = class extends Model3 {
};
Alert.init(
  {
    id: {
      type: DataTypes3.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    title: {
      type: DataTypes3.STRING,
      allowNull: false
    },
    message: {
      type: DataTypes3.TEXT,
      allowNull: false
    },
    type: {
      type: DataTypes3.ENUM("info", "warning", "error"),
      allowNull: false
    },
    targetRoles: {
      type: DataTypes3.JSON,
      allowNull: false
    }
  },
  {
    sequelize,
    modelName: "Alert",
    tableName: "alerts",
    timestamps: true
  }
);
var AlertModel = {
  create: async (alert) => {
    return await Alert.create(alert);
  },
  getRecent: async (userRole) => {
    return await Alert.findAll({
      where: sequelize.where(
        sequelize.fn("JSON_CONTAINS", sequelize.col("targetRoles"), JSON.stringify(userRole)),
        1
      ),
      order: [["createdAt", "DESC"]],
      limit: 10
    });
  }
};

// backend/models/Announcement.ts
import { createRequire as createRequire4 } from "node:module";
var require5 = createRequire4(import.meta.url);
var { DataTypes: DataTypes4, Model: Model4, Op: Op2 } = require5("sequelize");
var Announcement = class extends Model4 {
};
Announcement.init(
  {
    id: {
      type: DataTypes4.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    senderId: {
      type: DataTypes4.STRING,
      allowNull: false
    },
    senderType: {
      type: DataTypes4.ENUM("admin", "teacher"),
      allowNull: false
    },
    title: {
      type: DataTypes4.STRING,
      allowNull: false
    },
    content: {
      type: DataTypes4.TEXT,
      allowNull: false
    },
    type: {
      type: DataTypes4.ENUM(
        "parent_meeting",
        "teacher_meeting",
        "student_meeting",
        "all_meeting",
        "registration",
        "other"
      ),
      allowNull: false
    },
    audience: {
      type: DataTypes4.ENUM(
        "parents",
        "teachers",
        "students",
        "admins",
        "all",
        "specific_student"
      ),
      allowNull: false
    },
    targetUserIds: {
      type: DataTypes4.JSON,
      allowNull: true,
      defaultValue: [],
      get() {
        const raw = this.getDataValue("targetUserIds");
        if (typeof raw === "string") {
          try {
            return JSON.parse(raw);
          } catch {
            return [];
          }
        }
        return Array.isArray(raw) ? raw : [];
      },
      set(val) {
        this.setDataValue(
          "targetUserIds",
          typeof val === "string" ? val : JSON.stringify(val || [])
        );
      }
    },
    isRead: {
      type: DataTypes4.JSON,
      allowNull: true,
      defaultValue: [],
      get() {
        const raw = this.getDataValue("isRead");
        if (typeof raw === "string") {
          try {
            return JSON.parse(raw);
          } catch {
            return [];
          }
        }
        return Array.isArray(raw) ? raw : [];
      },
      set(val) {
        this.setDataValue(
          "isRead",
          typeof val === "string" ? val : JSON.stringify(val || [])
        );
      }
    }
  },
  {
    sequelize,
    modelName: "Announcement",
    tableName: "announcements",
    timestamps: true
  }
);
var AnnouncementModel = {
  create: async (data) => {
    return await Announcement.create(data);
  },
  getAll: async () => {
    return await Announcement.findAll({
      order: [["createdAt", "DESC"]]
    });
  },
  getById: async (id) => {
    return await Announcement.findByPk(id);
  },
  getBySender: async (senderId) => {
    return await Announcement.findAll({
      where: { senderId },
      order: [["createdAt", "DESC"]]
    });
  },
  getForUser: async (userId, userType) => {
    const whereClause = {
      [Op2.or]: [
        { audience: "all" }
      ]
    };
    if (userType === "student") {
      whereClause[Op2.or].push(
        { audience: "students" },
        {
          audience: "specific_student",
          [Op2.and]: [
            sequelize.where(
              sequelize.fn("JSON_CONTAINS", sequelize.col("targetUserIds"), JSON.stringify(userId)),
              1
            )
          ]
        }
      );
    } else if (userType === "parent") {
      whereClause[Op2.or].push({ audience: "parents" });
    } else if (userType === "teacher") {
      whereClause[Op2.or].push({ audience: "teachers" });
    } else if (userType === "admin") {
      whereClause[Op2.or].push({ audience: "admins" });
    }
    return await Announcement.findAll({
      where: whereClause,
      order: [["createdAt", "DESC"]]
    });
  },
  update: async (id, data) => {
    const announcement = await Announcement.findByPk(id);
    if (announcement) {
      return await announcement.update(data);
    }
    return null;
  },
  delete: async (id) => {
    const announcement = await Announcement.findByPk(id);
    if (announcement) {
      await announcement.destroy();
      return true;
    }
    return false;
  },
  markAsRead: async (id, userId) => {
    const announcement = await Announcement.findByPk(id);
    if (announcement) {
      let isRead = announcement.isRead;
      if (typeof isRead === "string") {
        try {
          isRead = JSON.parse(isRead);
        } catch {
          isRead = [];
        }
      }
      if (!Array.isArray(isRead)) {
        isRead = [];
      }
      if (!isRead.includes(userId)) {
        isRead.push(userId);
        return await announcement.update({ isRead });
      }
      return announcement;
    }
    return null;
  }
};

// backend/models/Assignment.ts
import { createRequire as createRequire5 } from "node:module";
var require6 = createRequire5(import.meta.url);
var { DataTypes: DataTypes5, Model: Model5 } = require6("sequelize");
var Assignment = class extends Model5 {
};
Assignment.init(
  {
    id: {
      type: DataTypes5.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    courseId: {
      type: DataTypes5.STRING,
      allowNull: false
    },
    teacherId: {
      type: DataTypes5.STRING,
      allowNull: false
    },
    title: {
      type: DataTypes5.STRING,
      allowNull: false
    },
    description: {
      type: DataTypes5.TEXT,
      allowNull: false
    },
    dueDate: {
      type: DataTypes5.STRING,
      allowNull: false
    },
    maxPoints: {
      type: DataTypes5.INTEGER,
      allowNull: false
    }
  },
  {
    sequelize,
    modelName: "Assignment",
    tableName: "assignments",
    timestamps: true
  }
);
var AssignmentModel = {
  create: async (data) => {
    return await Assignment.create(data);
  },
  getByCourse: async (courseId) => {
    return await Assignment.findAll({ where: { courseId } });
  }
};

// backend/models/Attendance.ts
import { createRequire as createRequire6 } from "node:module";
var require7 = createRequire6(import.meta.url);
var { DataTypes: DataTypes6, Model: Model6 } = require7("sequelize");
var Attendance = class extends Model6 {
};
Attendance.init(
  {
    id: {
      type: DataTypes6.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    studentId: {
      type: DataTypes6.STRING,
      allowNull: false
    },
    courseId: {
      type: DataTypes6.STRING,
      allowNull: false
    },
    date: {
      type: DataTypes6.STRING,
      allowNull: false
    },
    status: {
      type: DataTypes6.ENUM("present", "absent"),
      allowNull: false
    }
  },
  {
    sequelize,
    modelName: "Attendance",
    tableName: "attendance",
    timestamps: true
  }
);
var AttendanceModel = {
  record: async (data) => {
    return await Attendance.create(data);
  },
  getForStudent: async (studentId, courseId) => {
    const where = { studentId };
    if (courseId) {
      where.courseId = courseId;
    }
    return await Attendance.findAll({ where });
  }
};

// backend/models/AuditLog.ts
import { createRequire as createRequire7 } from "node:module";
var require8 = createRequire7(import.meta.url);
var { DataTypes: DataTypes7, Model: Model7 } = require8("sequelize");
var AuditLog = class extends Model7 {
};
AuditLog.init(
  {
    userId: {
      type: DataTypes7.STRING,
      allowNull: false
    },
    action: {
      type: DataTypes7.STRING,
      allowNull: false
    },
    entity: {
      type: DataTypes7.STRING,
      allowNull: false
    },
    entityId: {
      type: DataTypes7.STRING,
      allowNull: true
    },
    details: {
      type: DataTypes7.JSON,
      allowNull: true
    },
    ipAddress: {
      type: DataTypes7.STRING,
      allowNull: true
    }
  },
  {
    sequelize,
    modelName: "AuditLog",
    tableName: "auditLogs",
    timestamps: true
  }
);
var AuditLogModel = {
  log: async (data) => {
    return await AuditLog.create(data);
  },
  getRecent: async (count = 50) => {
    return await AuditLog.findAll({
      order: [["createdAt", "DESC"]],
      limit: count
    });
  }
};

// backend/models/Book.ts
import { createRequire as createRequire8 } from "node:module";
var require9 = createRequire8(import.meta.url);
var { DataTypes: DataTypes8, Model: Model8, Op: Op3 } = require9("sequelize");
var Book = class extends Model8 {
};
Book.init(
  {
    id: {
      type: DataTypes8.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    isbn: {
      type: DataTypes8.STRING,
      allowNull: false
    },
    title: {
      type: DataTypes8.STRING,
      allowNull: false
    },
    author: {
      type: DataTypes8.STRING,
      allowNull: false
    },
    category: {
      type: DataTypes8.STRING,
      allowNull: false
    },
    availableCopies: {
      type: DataTypes8.INTEGER,
      allowNull: false
    },
    totalCopies: {
      type: DataTypes8.INTEGER,
      allowNull: false
    }
  },
  {
    sequelize,
    modelName: "Book",
    tableName: "books",
    timestamps: true
  }
);
var BookModel = {
  getById: async (id) => {
    return await Book.findByPk(id);
  },
  search: async (term) => {
    return await Book.findAll({
      where: {
        title: {
          [Op3.like]: `%${term}%`
        }
      }
    });
  }
};

// backend/models/ClassSession.ts
import { createRequire as createRequire9 } from "node:module";
var require10 = createRequire9(import.meta.url);
var { DataTypes: DataTypes9, Model: Model9 } = require10("sequelize");
var ClassSession = class extends Model9 {
};
ClassSession.init(
  {
    id: {
      type: DataTypes9.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    scheduleId: {
      type: DataTypes9.STRING,
      allowNull: true
    },
    courseId: {
      type: DataTypes9.STRING,
      allowNull: false
    },
    date: {
      type: DataTypes9.STRING,
      allowNull: false
    },
    room: {
      type: DataTypes9.STRING,
      allowNull: false
    },
    topic: {
      type: DataTypes9.STRING,
      allowNull: true
    }
  },
  {
    sequelize,
    modelName: "ClassSession",
    tableName: "classSessions",
    timestamps: true
  }
);

// backend/models/Event.ts
import { createRequire as createRequire10 } from "node:module";
var require11 = createRequire10(import.meta.url);
var { DataTypes: DataTypes10, Model: Model10 } = require11("sequelize");
var Event = class extends Model10 {
};
Event.init(
  {
    id: {
      type: DataTypes10.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    title: {
      type: DataTypes10.STRING,
      allowNull: false
    },
    description: {
      type: DataTypes10.TEXT,
      allowNull: false
    },
    startDate: {
      type: DataTypes10.STRING,
      allowNull: false
    },
    endDate: {
      type: DataTypes10.STRING,
      allowNull: false
    },
    location: {
      type: DataTypes10.STRING,
      allowNull: false
    },
    organizerId: {
      type: DataTypes10.STRING,
      allowNull: false
    }
  },
  {
    sequelize,
    modelName: "Event",
    tableName: "events",
    timestamps: true
  }
);
var EventModel = {
  list: async () => {
    return await Event.findAll({
      order: [["startDate", "ASC"]]
    });
  }
};

// backend/models/Exam.ts
import { createRequire as createRequire11 } from "node:module";
var require12 = createRequire11(import.meta.url);
var { DataTypes: DataTypes11, Model: Model11 } = require12("sequelize");
var Exam = class extends Model11 {
};
Exam.init(
  {
    id: {
      type: DataTypes11.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    courseId: {
      type: DataTypes11.STRING,
      allowNull: false
    },
    title: {
      type: DataTypes11.STRING,
      allowNull: false
    },
    type: {
      type: DataTypes11.ENUM("midterm", "final", "quiz"),
      allowNull: false
    },
    date: {
      type: DataTypes11.STRING,
      allowNull: false
    },
    durationMinutes: {
      type: DataTypes11.INTEGER,
      allowNull: false
    },
    totalMarks: {
      type: DataTypes11.INTEGER,
      allowNull: false
    }
  },
  {
    sequelize,
    modelName: "Exam",
    tableName: "exams",
    timestamps: true
  }
);
var ExamModel = {
  getByCourse: async (courseId) => {
    return await Exam.findAll({ where: { courseId } });
  }
};

// backend/models/ExamAttempt.ts
import { createRequire as createRequire12 } from "node:module";
var require13 = createRequire12(import.meta.url);
var { DataTypes: DataTypes12, Model: Model12 } = require13("sequelize");
var ExamAttempt = class extends Model12 {
};
ExamAttempt.init(
  {
    id: {
      type: DataTypes12.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    studentId: {
      type: DataTypes12.STRING,
      allowNull: false
    },
    examId: {
      type: DataTypes12.STRING,
      allowNull: false
    },
    startTime: {
      type: DataTypes12.STRING,
      allowNull: false
    },
    endTime: {
      type: DataTypes12.STRING,
      allowNull: true
    },
    score: {
      type: DataTypes12.FLOAT,
      allowNull: true
    },
    responses: {
      type: DataTypes12.JSON,
      allowNull: true
    },
    status: {
      type: DataTypes12.ENUM("in-progress", "submitted", "graded"),
      allowNull: false,
      defaultValue: "in-progress"
    }
  },
  {
    sequelize,
    modelName: "ExamAttempt",
    tableName: "examAttempts",
    timestamps: true
  }
);

// backend/models/Fee.ts
import { createRequire as createRequire13 } from "node:module";
var require14 = createRequire13(import.meta.url);
var { DataTypes: DataTypes13, Model: Model13 } = require14("sequelize");
var Fee = class extends Model13 {
};
Fee.init(
  {
    id: {
      type: DataTypes13.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    studentId: {
      type: DataTypes13.STRING,
      allowNull: false
    },
    type: {
      type: DataTypes13.ENUM("tuition", "hostel", "library", "other"),
      allowNull: false
    },
    amount: {
      type: DataTypes13.FLOAT,
      allowNull: false
    },
    dueDate: {
      type: DataTypes13.STRING,
      allowNull: false
    },
    status: {
      type: DataTypes13.ENUM("pending", "paid", "overdue"),
      allowNull: false,
      defaultValue: "pending"
    },
    paidAt: {
      type: DataTypes13.STRING,
      allowNull: true
    },
    transactionId: {
      type: DataTypes13.STRING,
      allowNull: true
    }
  },
  {
    sequelize,
    modelName: "Fee",
    tableName: "fees",
    timestamps: true
  }
);
var FeeModel = {
  getAll: async () => {
    return await Fee.findAll({ order: [["createdAt", "DESC"]] });
  },
  getForStudent: async (studentId) => {
    return await Fee.findAll({ where: { studentId }, order: [["createdAt", "DESC"]] });
  },
  create: async (data) => {
    return await Fee.create(data);
  }
};

// backend/models/Grade.ts
import { createRequire as createRequire14 } from "node:module";
var require15 = createRequire14(import.meta.url);
var { DataTypes: DataTypes14, Model: Model14 } = require15("sequelize");
var Grade = class extends Model14 {
};
Grade.init(
  {
    id: {
      type: DataTypes14.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    studentId: {
      type: DataTypes14.STRING,
      allowNull: false
    },
    courseId: {
      type: DataTypes14.STRING,
      allowNull: false
    },
    teacherId: {
      type: DataTypes14.STRING,
      allowNull: false
    },
    grade: {
      type: DataTypes14.STRING,
      allowNull: false
    },
    score: {
      type: DataTypes14.FLOAT,
      allowNull: false
    },
    semester: {
      type: DataTypes14.STRING,
      allowNull: false
    },
    status: {
      type: DataTypes14.ENUM("pending", "approved"),
      allowNull: false,
      defaultValue: "pending"
    }
  },
  {
    sequelize,
    modelName: "Grade",
    tableName: "grades",
    timestamps: true
  }
);
var GradeModel = {
  getByStudent: async (studentId, semester) => {
    const where = { studentId };
    if (semester) {
      where.semester = semester;
    }
    return await Grade.findAll({ where });
  }
};

// backend/models/GradeAppeal.ts
import { createRequire as createRequire15 } from "node:module";
var require16 = createRequire15(import.meta.url);
var { DataTypes: DataTypes15, Model: Model15 } = require16("sequelize");
var GradeAppeal = class extends Model15 {
};
GradeAppeal.init(
  {
    id: {
      type: DataTypes15.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    gradeId: {
      type: DataTypes15.STRING,
      allowNull: false
    },
    studentId: {
      type: DataTypes15.STRING,
      allowNull: false
    },
    reason: {
      type: DataTypes15.TEXT,
      allowNull: false
    },
    status: {
      type: DataTypes15.ENUM("pending", "reviewed", "resolved", "rejected"),
      allowNull: false,
      defaultValue: "pending"
    },
    teacherComments: {
      type: DataTypes15.TEXT,
      allowNull: true
    },
    adminComments: {
      type: DataTypes15.TEXT,
      allowNull: true
    }
  },
  {
    sequelize,
    modelName: "GradeAppeal",
    tableName: "gradeAppeals",
    timestamps: true
  }
);
var GradeAppealModel = {
  getForStudent: async (studentId) => {
    return await GradeAppeal.findAll({ where: { studentId } });
  }
};

// backend/models/GradeReport.ts
import { createRequire as createRequire16 } from "node:module";
var require17 = createRequire16(import.meta.url);
var { DataTypes: DataTypes16, Model: Model16 } = require17("sequelize");
var GradeReport = class extends Model16 {
};
GradeReport.init(
  {
    id: {
      type: DataTypes16.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    teacherId: {
      type: DataTypes16.STRING,
      allowNull: false
    },
    studentId: {
      type: DataTypes16.STRING,
      allowNull: false
    },
    academicYear: {
      type: DataTypes16.STRING,
      allowNull: false
    },
    semester: {
      type: DataTypes16.STRING,
      allowNull: false
    },
    courseName: {
      type: DataTypes16.STRING,
      allowNull: false
    },
    courseCode: {
      type: DataTypes16.STRING,
      allowNull: true
    },
    grade: {
      type: DataTypes16.STRING,
      allowNull: false
    },
    score: {
      type: DataTypes16.FLOAT,
      allowNull: false
    },
    remarks: {
      type: DataTypes16.TEXT,
      allowNull: true
    },
    status: {
      type: DataTypes16.ENUM("pending", "approved", "rejected"),
      allowNull: false,
      defaultValue: "pending"
    },
    approvedBy: {
      type: DataTypes16.STRING,
      allowNull: true
    },
    approvedAt: {
      type: DataTypes16.DATE,
      allowNull: true
    },
    visibleToStudent: {
      type: DataTypes16.BOOLEAN,
      allowNull: false,
      defaultValue: false
    },
    visibleToParent: {
      type: DataTypes16.BOOLEAN,
      allowNull: false,
      defaultValue: false
    }
  },
  {
    sequelize,
    modelName: "GradeReport",
    tableName: "gradeReports",
    timestamps: true
  }
);
var GradeReportModel = {
  create: async (data) => {
    return await GradeReport.create(data);
  },
  getAll: async () => {
    return await GradeReport.findAll({
      order: [["createdAt", "DESC"]]
    });
  },
  getById: async (id) => {
    return await GradeReport.findByPk(id);
  },
  getByTeacher: async (teacherId) => {
    return await GradeReport.findAll({
      where: { teacherId },
      order: [["createdAt", "DESC"]]
    });
  },
  getPending: async () => {
    return await GradeReport.findAll({
      where: { status: "pending" },
      order: [["createdAt", "DESC"]]
    });
  },
  getByStudent: async (studentId, approvedOnly = true) => {
    const where = { studentId, visibleToStudent: true };
    if (approvedOnly) {
      where.status = "approved";
    }
    return await GradeReport.findAll({
      where,
      order: [["createdAt", "DESC"]]
    });
  },
  getByParent: async (studentIds) => {
    return await GradeReport.findAll({
      where: {
        studentId: studentIds,
        visibleToParent: true,
        status: "approved"
      },
      order: [["createdAt", "DESC"]]
    });
  },
  update: async (id, data) => {
    const report = await GradeReport.findByPk(id);
    if (report) {
      return await report.update(data);
    }
    return null;
  },
  approve: async (id, adminId, visibleToStudent, visibleToParent) => {
    return await GradeReport.update(
      {
        status: "approved",
        approvedBy: adminId,
        approvedAt: /* @__PURE__ */ new Date(),
        visibleToStudent,
        visibleToParent
      },
      { where: { id } }
    );
  },
  reject: async (id, remarks) => {
    return await GradeReport.update(
      {
        status: "rejected",
        remarks: remarks || void 0
      },
      { where: { id } }
    );
  },
  delete: async (id) => {
    const report = await GradeReport.findByPk(id);
    if (report) {
      await report.destroy();
      return true;
    }
    return false;
  }
};

// backend/models/Message.ts
import { createRequire as createRequire17 } from "node:module";
var require18 = createRequire17(import.meta.url);
var { DataTypes: DataTypes17, Model: Model17, Op: Op4 } = require18("sequelize");
var Message = class extends Model17 {
};
Message.init(
  {
    id: {
      type: DataTypes17.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    senderId: {
      type: DataTypes17.STRING,
      allowNull: false
    },
    receiverId: {
      type: DataTypes17.STRING,
      allowNull: false
    },
    content: {
      type: DataTypes17.TEXT,
      allowNull: false
    },
    isRead: {
      type: DataTypes17.BOOLEAN,
      allowNull: false,
      defaultValue: false
    }
  },
  {
    sequelize,
    modelName: "Message",
    tableName: "messages",
    timestamps: true
  }
);
var MessageModel = {
  getBetweenUsers: async (userA, userB) => {
    return await Message.findAll({
      where: {
        [Op4.or]: [
          { senderId: userA, receiverId: userB },
          { senderId: userB, receiverId: userA }
        ]
      },
      order: [["createdAt", "ASC"]]
    });
  }
};

// backend/models/Notification.ts
import { createRequire as createRequire18 } from "node:module";
var require19 = createRequire18(import.meta.url);
var { DataTypes: DataTypes18, Model: Model18 } = require19("sequelize");
var Notification = class extends Model18 {
};
Notification.init(
  {
    id: {
      type: DataTypes18.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    userId: {
      type: DataTypes18.STRING,
      allowNull: false
    },
    title: {
      type: DataTypes18.STRING,
      allowNull: false
    },
    message: {
      type: DataTypes18.TEXT,
      allowNull: false
    },
    type: {
      type: DataTypes18.STRING,
      allowNull: true
    },
    isRead: {
      type: DataTypes18.BOOLEAN,
      allowNull: false,
      defaultValue: false
    }
  },
  {
    sequelize,
    modelName: "Notification",
    tableName: "notifications",
    timestamps: true
  }
);
var NotificationModel = {
  getForUser: async (userId) => {
    return await Notification.findAll({
      where: { userId },
      order: [["createdAt", "DESC"]]
    });
  }
};

// backend/models/Parent.ts
import { createRequire as createRequire19 } from "node:module";
var require20 = createRequire19(import.meta.url);
var { DataTypes: DataTypes19, Model: Model19 } = require20("sequelize");
var Parent = class extends Model19 {
};
Parent.init(
  {
    userId: {
      type: DataTypes19.STRING,
      primaryKey: true
    },
    email: {
      type: DataTypes19.STRING,
      allowNull: false,
      unique: true
    },
    password: {
      type: DataTypes19.STRING,
      allowNull: false
    },
    displayName: {
      type: DataTypes19.STRING,
      allowNull: true
    },
    linkedStudentIds: {
      type: DataTypes19.JSON,
      allowNull: false,
      defaultValue: []
    },
    emergencyContact: {
      type: DataTypes19.STRING,
      allowNull: true
    }
  },
  {
    sequelize,
    modelName: "Parent",
    tableName: "parents",
    timestamps: true
  }
);
var ParentModel = {
  getById: async (id) => {
    return await Parent.findByPk(id);
  },
  getByEmail: async (email) => {
    return await Parent.findOne({ where: { email } });
  }
};

// backend/models/ParentStudentLink.ts
import { createRequire as createRequire20 } from "node:module";
var require21 = createRequire20(import.meta.url);
var { DataTypes: DataTypes20, Model: Model20 } = require21("sequelize");
var ParentStudentLink = class extends Model20 {
};
ParentStudentLink.init(
  {
    id: {
      type: DataTypes20.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    parentId: {
      type: DataTypes20.STRING,
      allowNull: false
    },
    studentId: {
      type: DataTypes20.STRING,
      allowNull: false
    },
    relationship: {
      type: DataTypes20.STRING,
      allowNull: false
    },
    isVerified: {
      type: DataTypes20.BOOLEAN,
      allowNull: false,
      defaultValue: false
    }
  },
  {
    sequelize,
    modelName: "ParentStudentLink",
    tableName: "parentStudentLinks",
    timestamps: true
  }
);
var ParentStudentLinkModel = {
  getLinksForParent: async (parentId) => {
    return await ParentStudentLink.findAll({ where: { parentId } });
  }
};

// backend/models/Question.ts
import { createRequire as createRequire21 } from "node:module";
var require22 = createRequire21(import.meta.url);
var { DataTypes: DataTypes21, Model: Model21 } = require22("sequelize");
var Question = class extends Model21 {
};
Question.init(
  {
    id: {
      type: DataTypes21.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    examId: {
      type: DataTypes21.STRING,
      allowNull: false
    },
    text: {
      type: DataTypes21.TEXT,
      allowNull: false
    },
    type: {
      type: DataTypes21.ENUM("multiple-choice", "true-false", "essay"),
      allowNull: false
    },
    options: {
      type: DataTypes21.JSON,
      allowNull: true
    },
    correctAnswer: {
      type: DataTypes21.STRING,
      allowNull: true
    },
    points: {
      type: DataTypes21.INTEGER,
      allowNull: false
    }
  },
  {
    sequelize,
    modelName: "Question",
    tableName: "questions",
    timestamps: true
  }
);

// backend/models/ResourceMaterial.ts
import { createRequire as createRequire22 } from "node:module";
var require23 = createRequire22(import.meta.url);
var { DataTypes: DataTypes22, Model: Model22 } = require23("sequelize");
var ResourceMaterial = class extends Model22 {
};
ResourceMaterial.init(
  {
    id: {
      type: DataTypes22.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    courseId: {
      type: DataTypes22.STRING,
      allowNull: false
    },
    teacherId: {
      type: DataTypes22.STRING,
      allowNull: false
    },
    title: {
      type: DataTypes22.STRING,
      allowNull: false
    },
    type: {
      type: DataTypes22.ENUM("pdf", "video", "link", "document"),
      allowNull: false
    },
    url: {
      type: DataTypes22.STRING,
      allowNull: false
    },
    uploadedAt: {
      type: DataTypes22.STRING,
      allowNull: false
    }
  },
  {
    sequelize,
    modelName: "ResourceMaterial",
    tableName: "resourceMaterials",
    timestamps: true
  }
);
var ResourceMaterialModel = {
  getForCourse: async (courseId) => {
    return await ResourceMaterial.findAll({ where: { courseId } });
  }
};

// backend/models/Schedule.ts
import { createRequire as createRequire23 } from "node:module";
var require24 = createRequire23(import.meta.url);
var { DataTypes: DataTypes23, Model: Model23 } = require24("sequelize");
var Schedule = class extends Model23 {
};
Schedule.init(
  {
    id: {
      type: DataTypes23.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    courseId: {
      type: DataTypes23.STRING,
      allowNull: false
    },
    teacherId: {
      type: DataTypes23.STRING,
      allowNull: false
    },
    dayOfWeek: {
      type: DataTypes23.STRING,
      allowNull: false
    },
    startTime: {
      type: DataTypes23.STRING,
      allowNull: false
    },
    endTime: {
      type: DataTypes23.STRING,
      allowNull: false
    },
    room: {
      type: DataTypes23.STRING,
      allowNull: false
    }
  },
  {
    sequelize,
    modelName: "Schedule",
    tableName: "schedules",
    timestamps: true
  }
);
var ScheduleModel = {
  getAll: async () => {
    return await Schedule.findAll();
  },
  getForTeacher: async (teacherId) => {
    return await Schedule.findAll({ where: { teacherId } });
  },
  getForCourse: async (courseId) => {
    return await Schedule.findAll({ where: { courseId } });
  }
};

// backend/models/Student.ts
import { createRequire as createRequire24 } from "node:module";
var require25 = createRequire24(import.meta.url);
var { DataTypes: DataTypes24, Model: Model24 } = require25("sequelize");
var Student = class extends Model24 {
};
Student.init(
  {
    userId: {
      type: DataTypes24.STRING,
      primaryKey: true
    },
    email: {
      type: DataTypes24.STRING,
      allowNull: false,
      unique: true
    },
    password: {
      type: DataTypes24.STRING,
      allowNull: false
    },
    displayName: {
      type: DataTypes24.STRING,
      allowNull: true
    },
    studentId: {
      type: DataTypes24.STRING,
      allowNull: false,
      unique: true
    },
    departmentId: {
      type: DataTypes24.STRING,
      allowNull: true
    },
    department: {
      type: DataTypes24.STRING,
      allowNull: true
    },
    academicYear: {
      type: DataTypes24.STRING,
      allowNull: true
    },
    semester: {
      type: DataTypes24.STRING,
      allowNull: true
    },
    year: {
      type: DataTypes24.STRING,
      allowNull: true
    },
    gpa: {
      type: DataTypes24.FLOAT,
      allowNull: true
    },
    academicStanding: {
      type: DataTypes24.STRING,
      allowNull: true
    },
    emergencyContact: {
      type: DataTypes24.STRING,
      allowNull: true
    },
    advisorId: {
      type: DataTypes24.STRING,
      allowNull: true
    },
    advisorName: {
      type: DataTypes24.STRING,
      allowNull: true
    }
  },
  {
    sequelize,
    modelName: "Student",
    tableName: "students",
    timestamps: true
  }
);
var StudentModel = {
  getAll: async () => {
    return await Student.findAll({
      order: [["createdAt", "DESC"]],
      attributes: ["userId", "email", "displayName", "studentId"]
    });
  },
  getByUserId: async (userId) => {
    return await Student.findByPk(userId);
  },
  getByStudentId: async (studentId) => {
    return await Student.findOne({ where: { studentId } });
  },
  getByEmail: async (email) => {
    return await Student.findOne({ where: { email } });
  }
};

// backend/models/StudentReport.ts
import { createRequire as createRequire25 } from "node:module";
var require26 = createRequire25(import.meta.url);
var { DataTypes: DataTypes25, Model: Model25 } = require26("sequelize");
var StudentReport = class extends Model25 {
};
StudentReport.init(
  {
    id: {
      type: DataTypes25.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    studentId: {
      type: DataTypes25.STRING,
      allowNull: false
    },
    type: {
      type: DataTypes25.ENUM("semester", "annual", "conduct"),
      allowNull: false
    },
    date: {
      type: DataTypes25.STRING,
      allowNull: false
    },
    content: {
      type: DataTypes25.TEXT,
      allowNull: false
    },
    generatedBy: {
      type: DataTypes25.STRING,
      allowNull: false
    }
  },
  {
    sequelize,
    modelName: "StudentReport",
    tableName: "studentReports",
    timestamps: true
  }
);
var StudentReportModel = {
  getForStudent: async (studentId) => {
    return await StudentReport.findAll({ where: { studentId } });
  }
};

// backend/models/Submission.ts
import { createRequire as createRequire26 } from "node:module";
var require27 = createRequire26(import.meta.url);
var { DataTypes: DataTypes26, Model: Model26 } = require27("sequelize");
var Submission = class extends Model26 {
};
Submission.init(
  {
    id: {
      type: DataTypes26.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    assignmentId: {
      type: DataTypes26.STRING,
      allowNull: false
    },
    studentId: {
      type: DataTypes26.STRING,
      allowNull: false
    },
    content: {
      type: DataTypes26.TEXT,
      allowNull: true
    },
    fileUrl: {
      type: DataTypes26.STRING,
      allowNull: true
    },
    submittedAt: {
      type: DataTypes26.STRING,
      allowNull: false
    },
    grade: {
      type: DataTypes26.FLOAT,
      allowNull: true
    },
    feedback: {
      type: DataTypes26.TEXT,
      allowNull: true
    }
  },
  {
    sequelize,
    modelName: "Submission",
    tableName: "submissions",
    timestamps: true
  }
);

// backend/models/SystemSetting.ts
import { createRequire as createRequire27 } from "node:module";
var require28 = createRequire27(import.meta.url);
var { DataTypes: DataTypes27, Model: Model27 } = require28("sequelize");
var SystemSetting = class extends Model27 {
};
SystemSetting.init(
  {
    key: {
      type: DataTypes27.STRING,
      primaryKey: true
    },
    value: {
      type: DataTypes27.JSON,
      allowNull: false
    },
    description: {
      type: DataTypes27.STRING,
      allowNull: true
    }
  },
  {
    sequelize,
    modelName: "SystemSetting",
    tableName: "systemSettings",
    timestamps: true
  }
);
var SystemSettingModel = {
  get: async (key) => {
    return await SystemSetting.findByPk(key);
  },
  set: async (setting) => {
    await SystemSetting.upsert(setting);
  }
};

// backend/models/Teacher.ts
import { createRequire as createRequire28 } from "node:module";
var require29 = createRequire28(import.meta.url);
var { DataTypes: DataTypes28, Model: Model28 } = require29("sequelize");
var Teacher = class extends Model28 {
};
Teacher.init(
  {
    userId: {
      type: DataTypes28.STRING,
      primaryKey: true
    },
    email: {
      type: DataTypes28.STRING,
      allowNull: false,
      unique: true
    },
    password: {
      type: DataTypes28.STRING,
      allowNull: false
    },
    displayName: {
      type: DataTypes28.STRING,
      allowNull: true
    },
    departmentId: {
      type: DataTypes28.STRING,
      allowNull: true
    },
    isApproved: {
      type: DataTypes28.BOOLEAN,
      allowNull: false,
      defaultValue: false
    }
  },
  {
    sequelize,
    modelName: "Teacher",
    tableName: "teachers",
    timestamps: true
  }
);
var TeacherModel = {
  getById: async (id) => {
    return await Teacher.findByPk(id);
  },
  getByEmail: async (email) => {
    return await Teacher.findOne({ where: { email } });
  }
};

// backend/models/TeacherAssignment.ts
import { createRequire as createRequire29 } from "node:module";
var require30 = createRequire29(import.meta.url);
var { DataTypes: DataTypes29, Model: Model29 } = require30("sequelize");
var TeacherAssignment = class extends Model29 {
};
TeacherAssignment.init(
  {
    id: {
      type: DataTypes29.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    teacherId: {
      type: DataTypes29.STRING,
      allowNull: false
    },
    courseId: {
      type: DataTypes29.STRING,
      allowNull: false
    },
    semester: {
      type: DataTypes29.STRING,
      allowNull: false
    },
    role: {
      type: DataTypes29.ENUM("lead", "assistant"),
      allowNull: false
    }
  },
  {
    sequelize,
    modelName: "TeacherAssignment",
    tableName: "teacherAssignments",
    timestamps: true
  }
);

// backend/models/TeacherID.ts
import { createRequire as createRequire30 } from "node:module";
var require31 = createRequire30(import.meta.url);
var { DataTypes: DataTypes30, Model: Model30 } = require31("sequelize");
var TeacherID = class extends Model30 {
};
TeacherID.init(
  {
    teacherId: {
      type: DataTypes30.STRING,
      primaryKey: true
    },
    cardCode: {
      type: DataTypes30.STRING,
      allowNull: false
    },
    issuedAt: {
      type: DataTypes30.STRING,
      allowNull: false
    },
    expiresAt: {
      type: DataTypes30.STRING,
      allowNull: false
    },
    status: {
      type: DataTypes30.ENUM("active", "suspended", "expired"),
      allowNull: false,
      defaultValue: "active"
    }
  },
  {
    sequelize,
    modelName: "TeacherID",
    tableName: "teacherIDs",
    timestamps: true
  }
);

// backend/models/SchoolID.ts
import { createRequire as createRequire31 } from "node:module";
var require32 = createRequire31(import.meta.url);
var { DataTypes: DataTypes31, Model: Model31 } = require32("sequelize");
var SchoolID = class extends Model31 {
};
SchoolID.init(
  {
    userId: {
      type: DataTypes31.STRING,
      primaryKey: true
    },
    barcode: {
      type: DataTypes31.STRING,
      allowNull: false
    },
    validUntil: {
      type: DataTypes31.STRING,
      allowNull: false
    },
    cardType: {
      type: DataTypes31.ENUM("student", "staff", "visitor"),
      allowNull: false
    }
  },
  {
    sequelize,
    modelName: "SchoolID",
    tableName: "schoolIDs",
    timestamps: true
  }
);
var SchoolIDModel = {
  getForUser: async (userId) => {
    return await SchoolID.findByPk(userId);
  }
};

// backend/models/Transportation.ts
import { createRequire as createRequire32 } from "node:module";
var require33 = createRequire32(import.meta.url);
var { DataTypes: DataTypes32, Model: Model32 } = require33("sequelize");
var BusRoute = class extends Model32 {
};
BusRoute.init(
  {
    id: {
      type: DataTypes32.STRING,
      primaryKey: true
    },
    name: {
      type: DataTypes32.STRING,
      allowNull: false
    },
    routeNumber: {
      type: DataTypes32.STRING,
      allowNull: false
    },
    driverName: {
      type: DataTypes32.STRING,
      allowNull: false
    },
    driverPhone: {
      type: DataTypes32.STRING,
      allowNull: false
    },
    capacity: {
      type: DataTypes32.INTEGER,
      allowNull: false,
      defaultValue: 40
    },
    currentStudents: {
      type: DataTypes32.INTEGER,
      allowNull: false,
      defaultValue: 0
    },
    stops: {
      type: DataTypes32.JSON,
      allowNull: false,
      defaultValue: [],
      get() {
        const raw = this.getDataValue("stops");
        if (!raw) return [];
        if (typeof raw === "string") {
          try {
            const parsed = JSON.parse(raw);
            return Array.isArray(parsed) ? parsed : [];
          } catch {
            return [];
          }
        }
        return Array.isArray(raw) ? raw : [];
      },
      set(val) {
        if (typeof val === "string") {
          try {
            val = JSON.parse(val);
          } catch {
          }
        }
        this.setDataValue("stops", Array.isArray(val) ? val : []);
      }
    },
    fee: {
      type: DataTypes32.FLOAT,
      allowNull: false,
      defaultValue: 0
    },
    status: {
      type: DataTypes32.ENUM("Active", "Inactive"),
      allowNull: false,
      defaultValue: "Active"
    }
  },
  {
    sequelize,
    modelName: "BusRoute",
    tableName: "bus_routes",
    timestamps: true
  }
);
var BusAssignment = class extends Model32 {
};
BusAssignment.init(
  {
    id: {
      type: DataTypes32.STRING,
      primaryKey: true
    },
    studentName: {
      type: DataTypes32.STRING,
      allowNull: false
    },
    gradeLevel: {
      type: DataTypes32.INTEGER,
      allowNull: false
    },
    section: {
      type: DataTypes32.STRING,
      allowNull: false
    },
    routeId: {
      type: DataTypes32.STRING,
      allowNull: false
    },
    routeName: {
      type: DataTypes32.STRING,
      allowNull: false
    },
    stopId: {
      type: DataTypes32.STRING,
      allowNull: false
    },
    stopName: {
      type: DataTypes32.STRING,
      allowNull: false
    },
    feePaid: {
      type: DataTypes32.BOOLEAN,
      allowNull: false,
      defaultValue: false
    },
    assignmentDate: {
      type: DataTypes32.STRING,
      allowNull: false
    }
  },
  {
    sequelize,
    modelName: "BusAssignment",
    tableName: "bus_assignments",
    timestamps: true
  }
);

// backend/models/HealthRecord.ts
import { createRequire as createRequire33 } from "node:module";
var require34 = createRequire33(import.meta.url);
var { DataTypes: DataTypes33, Model: Model33 } = require34("sequelize");
var HealthRecord = class extends Model33 {
};
HealthRecord.init(
  {
    id: {
      type: DataTypes33.STRING,
      primaryKey: true
    },
    studentName: {
      type: DataTypes33.STRING,
      allowNull: false
    },
    gradeLevel: {
      type: DataTypes33.INTEGER,
      allowNull: false
    },
    section: {
      type: DataTypes33.STRING,
      allowNull: false
    },
    bloodType: {
      type: DataTypes33.STRING,
      allowNull: false,
      defaultValue: "O+"
    },
    allergies: {
      type: DataTypes33.JSON,
      allowNull: false,
      defaultValue: []
    },
    medicalConditions: {
      type: DataTypes33.JSON,
      allowNull: false,
      defaultValue: []
    },
    emergencyContactName: {
      type: DataTypes33.STRING,
      allowNull: false
    },
    emergencyContactPhone: {
      type: DataTypes33.STRING,
      allowNull: false
    },
    emergencyContactRelationship: {
      type: DataTypes33.STRING,
      allowNull: false,
      defaultValue: "Parent"
    },
    immunizations: {
      type: DataTypes33.JSON,
      allowNull: false,
      defaultValue: []
    },
    lastCheckup: {
      type: DataTypes33.STRING,
      allowNull: true
    },
    notes: {
      type: DataTypes33.TEXT,
      allowNull: true,
      defaultValue: ""
    }
  },
  {
    sequelize,
    modelName: "HealthRecord",
    tableName: "health_records",
    timestamps: true
  }
);

// backend/routes/adminPreferences.ts
import { Router } from "express";
var router = Router();
router.get("/:adminId", async (req, res) => {
  try {
    const prefs = await AdminPreferenceModel.get(req.params.adminId);
    res.json(prefs || { theme: "light", notificationsEnabled: true });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch preferences" });
  }
});
router.post("/", async (req, res) => {
  try {
    await AdminPreferenceModel.save(req.body);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: "Failed to save preferences" });
  }
});
var adminPreferences_default = router;

// backend/routes/audit.ts
import { Router as Router2 } from "express";
var router2 = Router2();
router2.get("/recent", async (req, res) => {
  try {
    const logs = await AuditLogModel.getRecent(100);
    res.json(logs);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch audit logs" });
  }
});
var audit_default = router2;

// backend/routes/messages.ts
import { Router as Router3 } from "express";
var router3 = Router3();
router3.get("/conversation", async (req, res) => {
  const { userA, userB } = req.query;
  try {
    const messages = await MessageModel.getBetweenUsers(userA, userB);
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch messages" });
  }
});
var messages_default = router3;

// backend/routes/notifications.ts
import { Router as Router4 } from "express";
var router4 = Router4();
router4.get("/user/:userId", async (req, res) => {
  try {
    const notifications = await NotificationModel.getForUser(req.params.userId);
    res.json(notifications);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch notifications" });
  }
});
var notifications_default = router4;

// backend/routes/settings.ts
import { Router as Router5 } from "express";
var router5 = Router5();
router5.get("/:key", async (req, res) => {
  try {
    const setting = await SystemSettingModel.get(req.params.key);
    res.json(setting);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch setting" });
  }
});
router5.post("/", async (req, res) => {
  try {
    await SystemSettingModel.set(req.body);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: "Failed to save setting" });
  }
});
var settings_default = router5;

// backend/routes/attendance.ts
import { Router as Router6 } from "express";
var router6 = Router6();
router6.get("/", async (req, res) => {
  try {
    const attendance = await Attendance.findAll({ order: [["date", "DESC"]] });
    res.json(attendance);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch attendance" });
  }
});
router6.get("/student/:studentId", async (req, res) => {
  try {
    const attendance = await AttendanceModel.getForStudent(req.params.studentId, req.query.courseId);
    res.json(attendance);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch attendance" });
  }
});
router6.post("/", async (req, res) => {
  try {
    const docRef = await AttendanceModel.record(req.body);
    res.json({ id: docRef.id });
  } catch (error) {
    res.status(500).json({ error: "Failed to record attendance" });
  }
});
var attendance_default = router6;

// backend/routes/grades.ts
import { Router as Router7 } from "express";
var router7 = Router7();
router7.get("/student/:studentId", async (req, res) => {
  try {
    const grades = await GradeModel.getByStudent(req.params.studentId, req.query.semester);
    res.json(grades);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch grades" });
  }
});
var grades_default = router7;

// backend/routes/ids.ts
import { Router as Router8 } from "express";
var router8 = Router8();
router8.get("/user/:userId", async (req, res) => {
  try {
    const idCard = await SchoolIDModel.getForUser(req.params.userId);
    res.json(idCard);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch ID card" });
  }
});
var ids_default = router8;

// backend/routes/reports.ts
import { Router as Router9 } from "express";
var router9 = Router9();
router9.get("/student/:studentId", async (req, res) => {
  try {
    const reports = await StudentReportModel.getForStudent(req.params.studentId);
    res.json(reports);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch reports" });
  }
});
var reports_default = router9;

// backend/routes/students.ts
import { Router as Router10 } from "express";
var router10 = Router10();
router10.get("/", async (req, res) => {
  try {
    const students = await StudentModel.getAll();
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch students" });
  }
});
router10.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    let student = await StudentModel.getByStudentId(id);
    if (!student) {
      student = await StudentModel.getByUserId(id);
    }
    if (!student) {
      return res.status(404).json({ error: "Student not found" });
    }
    res.json(student);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch student" });
  }
});
var students_default = router10;

// backend/routes/teachers.ts
import { Router as Router11 } from "express";
var router11 = Router11();
router11.get("/:id", async (req, res) => {
  try {
    const teacher = await TeacherModel.getById(req.params.id);
    res.json(teacher);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch teacher" });
  }
});
var teachers_default = router11;

// backend/routes/admins.ts
import { Router as Router12 } from "express";
var router12 = Router12();
router12.get("/:id", async (req, res) => {
  try {
    const admin = await AdminModel.getById(req.params.id);
    res.json(admin);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch admin" });
  }
});
var admins_default = router12;

// backend/routes/exams.ts
import { Router as Router13 } from "express";
var router13 = Router13();
router13.get("/", async (req, res) => {
  try {
    const exams = await Exam.findAll({ order: [["date", "ASC"]] });
    res.json(exams);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch exams" });
  }
});
router13.get("/course/:courseId", async (req, res) => {
  try {
    const exams = await ExamModel.getByCourse(req.params.courseId);
    res.json(exams);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch exams" });
  }
});
var exams_default = router13;

// backend/routes/assignments.ts
import { Router as Router14 } from "express";
var router14 = Router14();
router14.get("/", async (req, res) => {
  try {
    const assignments = await Assignment.findAll({ order: [["createdAt", "DESC"]] });
    res.json(assignments);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch assignments" });
  }
});
router14.get("/course/:courseId", async (req, res) => {
  try {
    const assignments = await AssignmentModel.getByCourse(req.params.courseId);
    res.json(assignments);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch assignments" });
  }
});
router14.post("/", async (req, res) => {
  try {
    const docRef = await AssignmentModel.create(req.body);
    res.json({ id: docRef.id });
  } catch (error) {
    res.status(500).json({ error: "Failed to create assignment" });
  }
});
var assignments_default = router14;

// backend/routes/fees.ts
import { Router as Router15 } from "express";
var router15 = Router15();
router15.get("/", async (req, res) => {
  try {
    const fees = await FeeModel.getAll();
    res.json(fees);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch fees" });
  }
});
router15.get("/student/:studentId", async (req, res) => {
  try {
    const fees = await FeeModel.getForStudent(req.params.studentId);
    res.json(fees);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch fees" });
  }
});
router15.post("/", async (req, res) => {
  try {
    const fee = await Fee.create(req.body);
    res.status(201).json(fee);
  } catch (error) {
    res.status(500).json({ error: "Failed to create fee transaction" });
  }
});
var fees_default = router15;

// backend/routes/schedule.ts
import { Router as Router16 } from "express";
var router16 = Router16();
router16.get("/", async (req, res) => {
  try {
    const schedules = await ScheduleModel.getAll();
    res.json(schedules);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch schedules" });
  }
});
router16.get("/teacher/:teacherId", async (req, res) => {
  try {
    const schedule = await ScheduleModel.getForTeacher(req.params.teacherId);
    res.json(schedule);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch teacher schedule" });
  }
});
router16.get("/course/:courseId", async (req, res) => {
  try {
    const schedule = await ScheduleModel.getForCourse(req.params.courseId);
    res.json(schedule);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch course schedule" });
  }
});
router16.post("/", async (req, res) => {
  try {
    const schedule = await Schedule.create(req.body);
    res.status(201).json(schedule);
  } catch (error) {
    res.status(500).json({ error: "Failed to create schedule" });
  }
});
var schedule_default = router16;

// backend/routes/auth.ts
import dotenv2 from "dotenv";
import { Router as Router17 } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// backend/services/mailer.ts
import nodemailer from "nodemailer";
async function sendVerificationEmail({ to, code, name }) {
  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = parseInt(process.env.SMTP_PORT || "587", 10);
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const smtpFrom = process.env.SMTP_FROM || `"EduPortal High School" <noreply@eduportal.school>`;
  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Email Verification Code</title>
      <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f8fafc; margin: 0; padding: 20px; color: #1e293b; }
        .container { max-width: 560px; margin: 0 auto; background: #ffffff; border-radius: 24px; padding: 40px; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0,0,0,0.05); }
        .logo { font-size: 22px; font-weight: 900; color: #4f46e5; letter-spacing: -0.5px; margin-bottom: 24px; }
        .title { font-size: 24px; font-weight: 800; color: #0f172a; margin-bottom: 12px; }
        .text { font-size: 15px; color: #64748b; line-height: 1.6; margin-bottom: 24px; }
        .code-box { background: #eef2ff; border: 2px dashed #6366f1; border-radius: 16px; padding: 24px; text-align: center; margin-bottom: 24px; }
        .code { font-size: 38px; font-weight: 900; letter-spacing: 10px; color: #4338ca; font-family: 'Courier New', Courier, monospace; }
        .notice { font-size: 13px; color: #94a3b8; text-align: center; }
        .footer { border-top: 1px solid #f1f5f9; margin-top: 32px; padding-top: 20px; font-size: 12px; color: #94a3b8; text-align: center; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="logo">\u{1F393} EDUPORTAL HIGH SCHOOL</div>
        <div class="title">Verify Your Email Address</div>
        <p class="text">Hello ${name ? name : "Student/Parent"},</p>
        <p class="text">Thank you for registering at EduPortal High School. Use the 6-digit confirmation code below to verify your email address and complete your account registration:</p>
        
        <div class="code-box">
          <div class="code">${code}</div>
        </div>

        <p class="text">This code will expire in <strong>10 minutes</strong>. If you did not request this code, please ignore this email.</p>
        
        <div class="notice">\u{1F512} Never share your verification code with anyone.</div>
        
        <div class="footer">
          &copy; ${(/* @__PURE__ */ new Date()).getFullYear()} EduPortal High School Administration. All rights reserved.
        </div>
      </div>
    </body>
    </html>
  `;
  console.log("\n=========================================");
  console.log(`\u2709\uFE0F  [REGISTRATION VERIFICATION CODE]`);
  console.log(`\u{1F4E7}  Recipient: ${to}`);
  console.log(`\u{1F511}  Code:      ${code}`);
  console.log("=========================================\n");
  if (smtpHost && smtpUser && smtpPass) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass
        }
      });
      await transporter.sendMail({
        from: smtpFrom,
        to,
        subject: `Your EduPortal Verification Code: ${code}`,
        html: htmlContent
      });
      return {
        success: true,
        emailSent: true,
        message: `Verification code sent to ${to}`
      };
    } catch (err) {
      console.error("Failed to send real SMTP email, falling back to local verification:", err?.message || err);
      return {
        success: true,
        emailSent: false,
        devCode: code,
        message: `Email sending failed via SMTP, verification code generated for ${to}`
      };
    }
  }
  return {
    success: true,
    emailSent: false,
    devCode: code,
    message: `Verification code logged for ${to} (Configure SMTP in .env for live email delivery)`
  };
}
async function sendPasswordResetEmail({ to, code, name }) {
  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = parseInt(process.env.SMTP_PORT || "587", 10);
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const smtpFrom = process.env.SMTP_FROM || `"EduPortal High School" <noreply@eduportal.school>`;
  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Password Reset Code</title>
      <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f8fafc; margin: 0; padding: 20px; color: #1e293b; }
        .container { max-width: 560px; margin: 0 auto; background: #ffffff; border-radius: 24px; padding: 40px; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0,0,0,0.05); }
        .logo { font-size: 22px; font-weight: 900; color: #4f46e5; letter-spacing: -0.5px; margin-bottom: 24px; }
        .title { font-size: 24px; font-weight: 800; color: #0f172a; margin-bottom: 12px; }
        .text { font-size: 15px; color: #64748b; line-height: 1.6; margin-bottom: 24px; }
        .code-box { background: #fef2f2; border: 2px dashed #ef4444; border-radius: 16px; padding: 24px; text-align: center; margin-bottom: 24px; }
        .code { font-size: 38px; font-weight: 900; letter-spacing: 10px; color: #dc2626; font-family: 'Courier New', Courier, monospace; }
        .notice { font-size: 13px; color: #94a3b8; text-align: center; }
        .footer { border-top: 1px solid #f1f5f9; margin-top: 32px; padding-top: 20px; font-size: 12px; color: #94a3b8; text-align: center; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="logo">\u{1F393} EDUPORTAL HIGH SCHOOL</div>
        <div class="title">Password Reset Request</div>
        <p class="text">Hello ${name ? name : "User"},</p>
        <p class="text">We received a request to reset your password. Use the 6-digit confirmation code below to reset your credentials:</p>
        
        <div class="code-box">
          <div class="code">${code}</div>
        </div>

        <p class="text">This code will expire in <strong>15 minutes</strong>. If you did not request a password reset, please secure your account immediately.</p>
        
        <div class="notice">\u{1F512} Never share your reset code with anyone.</div>
        
        <div class="footer">
          &copy; ${(/* @__PURE__ */ new Date()).getFullYear()} EduPortal High School Administration. All rights reserved.
        </div>
      </div>
    </body>
    </html>
  `;
  console.log("\n=========================================");
  console.log(`\u{1F510}  [PASSWORD RESET CODE]`);
  console.log(`\u{1F4E7}  Recipient: ${to}`);
  console.log(`\u{1F511}  Code:      ${code}`);
  console.log("=========================================\n");
  if (smtpHost && smtpUser && smtpPass) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass
        }
      });
      await transporter.sendMail({
        from: smtpFrom,
        to,
        subject: `Your EduPortal Password Reset Code: ${code}`,
        html: htmlContent
      });
      return {
        success: true,
        emailSent: true,
        message: `Password reset code sent to ${to}`
      };
    } catch (err) {
      console.error("Failed to send SMTP reset email, falling back to local logging:", err?.message || err);
      return {
        success: true,
        emailSent: false,
        devCode: code,
        message: `Email sending failed via SMTP, reset code generated for ${to}`
      };
    }
  }
  return {
    success: true,
    emailSent: false,
    devCode: code,
    message: `Reset code logged for ${to} (Configure SMTP in .env for live email delivery)`
  };
}
async function sendWelcomeChangePasswordEmail({ to, name, role, code, resetLink, identifier }) {
  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = parseInt(process.env.SMTP_PORT || "587", 10);
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const smtpFrom = process.env.SMTP_FROM || `"EduPortal High School" <noreply@eduportal.school>`;
  const roleLabel = role.charAt(0).toUpperCase() + role.slice(1);
  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Welcome to EduPortal - Activate Your Account</title>
      <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f8fafc; margin: 0; padding: 20px; color: #1e293b; }
        .container { max-width: 580px; margin: 0 auto; background: #ffffff; border-radius: 24px; padding: 40px; border: 1px solid #e2e8f0; box-shadow: 0 10px 25px -5px rgba(0,0,0,0.05); }
        .logo { font-size: 22px; font-weight: 900; color: #4f46e5; letter-spacing: -0.5px; margin-bottom: 24px; }
        .title { font-size: 24px; font-weight: 800; color: #0f172a; margin-bottom: 12px; }
        .badge { display: inline-block; background-color: #e0e7ff; color: #3730a3; padding: 4px 12px; border-radius: 9999px; font-size: 12px; font-weight: 700; text-transform: uppercase; margin-bottom: 16px; }
        .text { font-size: 15px; color: #64748b; line-height: 1.6; margin-bottom: 20px; }
        .info-card { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 16px; padding: 20px; margin-bottom: 24px; }
        .info-row { display: flex; justify-content: space-between; padding: 6px 0; font-size: 14px; border-bottom: 1px solid #f1f5f9; }
        .info-row:last-child { border-bottom: none; }
        .info-label { color: #64748b; font-weight: 500; }
        .info-val { color: #0f172a; font-weight: 700; }
        .btn-container { text-align: center; margin: 32px 0; }
        .btn { background: #4f46e5; color: #ffffff !important; text-decoration: none; padding: 16px 36px; border-radius: 14px; font-weight: 800; font-size: 15px; display: inline-block; box-shadow: 0 4px 14px rgba(79, 70, 229, 0.35); }
        .code-box { background: #f1f5f9; border-radius: 12px; padding: 16px; text-align: center; margin: 20px 0; font-size: 13px; color: #475569; }
        .code { font-family: monospace; font-size: 22px; font-weight: 800; color: #1e293b; letter-spacing: 4px; margin-top: 6px; }
        .url-box { word-break: break-all; font-size: 12px; color: #6366f1; background: #faf5ff; padding: 12px; border-radius: 10px; margin-top: 10px; }
        .footer { border-top: 1px solid #f1f5f9; margin-top: 32px; padding-top: 20px; font-size: 12px; color: #94a3b8; text-align: center; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="logo">\u{1F393} EDUPORTAL HIGH SCHOOL</div>
        <div class="badge">${roleLabel} Account</div>
        <div class="title">Welcome, ${name || "User"}!</div>
        <p class="text">Your institutional account has been successfully registered by the School Administration. To complete your activation and secure your profile, please set your password using the link below:</p>
        
        <div class="info-card">
          <div class="info-row">
            <span class="info-label">Full Name:</span>
            <span class="info-val">${name || "Registered User"}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Account Role:</span>
            <span class="info-val">${roleLabel}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Official Email:</span>
            <span class="info-val">${to}</span>
          </div>
          ${identifier ? `
          <div class="info-row">
            <span class="info-label">Institutional ID:</span>
            <span class="info-val">${identifier}</span>
          </div>` : ""}
        </div>

        <div class="btn-container">
          <a href="${resetLink}" class="btn" target="_blank">Activate Account & Set Password &rarr;</a>
        </div>

        <div class="code-box">
          <div>Or enter this 6-digit verification code on the portal:</div>
          <div class="code">${code}</div>
        </div>

        <p class="text" style="font-size: 12px;">If the button does not open, copy and paste this verification link into your web browser:</p>
        <div class="url-box">${resetLink}</div>

        <div class="footer">
          &copy; ${(/* @__PURE__ */ new Date()).getFullYear()} EduPortal High School Administration. This link expires in 48 hours.
        </div>
      </div>
    </body>
    </html>
  `;
  console.log("\n=========================================");
  console.log(`\u{1F389}  [WELCOME & CHANGE PASSWORD EMAIL]`);
  console.log(`\u{1F4E7}  Recipient:    ${to} (${name})`);
  console.log(`\u{1F6E1}\uFE0F  Role:         ${role}`);
  console.log(`\u{1F511}  Setup Code:   ${code}`);
  console.log(`\u{1F517}  Direct Link:  ${resetLink}`);
  console.log("=========================================\n");
  if (smtpHost && smtpUser && smtpPass) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass
        }
      });
      await transporter.sendMail({
        from: smtpFrom,
        to,
        subject: `Welcome to EduPortal: Set your password for ${to}`,
        html: htmlContent
      });
      return {
        success: true,
        emailSent: true,
        resetLink,
        message: `Welcome and password setup link dispatched to ${to}`
      };
    } catch (err) {
      console.error("Failed to send welcome email via SMTP, falling back to local link logging:", err?.message || err);
      return {
        success: true,
        emailSent: false,
        devCode: code,
        resetLink,
        message: `Email sending failed via SMTP, welcome link logged for ${to}`
      };
    }
  }
  return {
    success: true,
    emailSent: false,
    devCode: code,
    resetLink,
    message: `Account created. Welcome & change password link logged for ${to}`
  };
}

// backend/routes/auth.ts
import { Op as Op5 } from "sequelize";
dotenv2.config();
var router17 = Router17();
var getJwtSecret = () => process.env.JWT_SECRET || "your-secret-key-change-in-production";
var settingsTableSyncPromise = null;
var ensureSettingsTable = () => {
  if (!settingsTableSyncPromise) {
    settingsTableSyncPromise = SystemSetting.sync().catch((err) => {
      settingsTableSyncPromise = null;
      throw err;
    });
  }
  return settingsTableSyncPromise;
};
async function setAuthCode(prefix, email, record) {
  await ensureSettingsTable();
  await SystemSetting.upsert({
    key: `${prefix}:${email}`,
    value: record,
    description: `Auth ${prefix} token`
  });
}
async function getAuthCode(prefix, email) {
  await ensureSettingsTable();
  const row = await SystemSetting.findByPk(`${prefix}:${email}`);
  if (!row) return null;
  const raw = row.value;
  if (typeof raw === "string") {
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }
  return raw || null;
}
async function deleteAuthCode(prefix, email) {
  await ensureSettingsTable();
  await SystemSetting.destroy({ where: { key: `${prefix}:${email}` } });
}
function resolveBaseUrl(req) {
  const candidates = [req.get("origin"), req.get("referer"), process.env.CLIENT_URL];
  for (const candidate of candidates) {
    if (candidate) {
      try {
        return new URL(candidate).origin;
      } catch {
      }
    }
  }
  const host = req.get("x-forwarded-host") || req.get("host");
  if (host) {
    const proto = req.get("x-forwarded-proto") || req.protocol || "https";
    return `${proto}://${host}`;
  }
  return `http://localhost:${process.env.PORT || 3e3}`;
}
var verifyAdmin = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ error: "Missing authorization token. Please log out and sign in again." });
    }
    const token = authHeader.split(" ")[1];
    if (!token || token === "null" || token === "undefined") {
      return res.status(401).json({ error: "Session token is missing. Please log out and sign in again." });
    }
    const decoded = jwt.verify(token, getJwtSecret());
    if (decoded.role !== "admin") {
      return res.status(403).json({ error: "Admin access required" });
    }
    req.user = decoded;
    next();
  } catch (error) {
    console.warn("verifyAdmin failed:", error?.message || error);
    res.status(401).json({ error: "Your session has expired or is invalid. Please log out and sign in again." });
  }
};
var createAndSendActivationLink = async (req, email, name, role, userId, identifier) => {
  const cleanEmail = email.trim().toLowerCase();
  const code = Math.floor(1e5 + Math.random() * 9e5).toString();
  const expiresAt = Date.now() + 48 * 60 * 60 * 1e3;
  await setAuthCode("reset_code", cleanEmail, {
    code,
    expiresAt,
    role,
    userId,
    displayName: name
  });
  const baseUrl = resolveBaseUrl(req);
  const resetLink = `${baseUrl}/reset-password?email=${encodeURIComponent(cleanEmail)}&code=${code}`;
  const mailResult = await sendWelcomeChangePasswordEmail({
    to: cleanEmail,
    name,
    role,
    code,
    resetLink,
    identifier
  });
  return { resetLink, code, mailResult };
};
router17.post("/admin/create-teacher", verifyAdmin, async (req, res) => {
  try {
    const { fullName, email, teacherId, phone, password } = req.body;
    const existingTeacher = await Teacher.findOne({ where: { email } });
    const existingStudent = await Student.findOne({ where: { email } });
    const existingParent = await Parent.findOne({ where: { email } });
    const existingAdmin = await Admin.findOne({ where: { email } });
    if (existingTeacher || existingStudent || existingParent || existingAdmin) {
      return res.status(400).json({ error: "User with this email already exists" });
    }
    const initialPwd = password || `Teach-${Math.random().toString(36).slice(-8)}!`;
    const hashedPassword = await bcrypt.hash(initialPwd, 10);
    const userId = `teacher-${teacherId || Date.now()}`;
    const teacher = await Teacher.create({
      userId,
      email,
      password: hashedPassword,
      displayName: fullName,
      isApproved: true
    });
    const activation = await createAndSendActivationLink(req, email, fullName, "teacher", userId, teacherId);
    res.json({
      message: activation.mailResult.emailSent ? `Teacher account created successfully. Verification and change-password link sent to ${email}` : `Teacher account created successfully. Email delivery fallback active for ${email}`,
      emailSent: activation.mailResult.emailSent,
      teacher: {
        id: userId,
        email,
        displayName: fullName
      },
      resetLink: activation.resetLink,
      devCode: activation.code
    });
  } catch (error) {
    console.error("Create teacher error:", error);
    res.status(500).json({ error: "Failed to create teacher account" });
  }
});
router17.get("/teachers", verifyAdmin, async (req, res) => {
  try {
    const teachers = await Teacher.findAll({
      attributes: ["userId", "email", "displayName", "isApproved", "createdAt"],
      order: [["createdAt", "DESC"]]
    });
    res.json({ teachers });
  } catch (error) {
    console.error("Get teachers error:", error);
    res.status(500).json({ error: "Failed to fetch teachers" });
  }
});
router17.get("/students", verifyAdmin, async (req, res) => {
  try {
    const students = await Student.findAll({
      attributes: ["userId", "email", "displayName", "studentId", "advisorId", "advisorName", "year", "semester"],
      order: [["createdAt", "DESC"]]
    });
    res.json({ students });
  } catch (error) {
    console.error("Get students error:", error);
    res.status(500).json({ error: "Failed to fetch students" });
  }
});
router17.post("/assign-advisor", verifyAdmin, async (req, res) => {
  try {
    const { teacherId, year, semester } = req.body;
    const teacher = await Teacher.findOne({ where: { userId: teacherId } });
    if (!teacher) {
      return res.status(404).json({ error: "Teacher not found" });
    }
    await Student.update(
      { advisorId: teacherId, advisorName: teacher.displayName },
      { where: { year, semester } }
    );
    res.json({ message: "Advisor assigned successfully" });
  } catch (error) {
    console.error("Assign advisor error:", error);
    res.status(500).json({ error: "Failed to assign advisor" });
  }
});
router17.get("/advisor-credentials/:teacherId", verifyAdmin, async (req, res) => {
  try {
    const { teacherId } = req.params;
    const students = await Student.findAll({
      where: { advisorId: teacherId },
      attributes: ["studentId", "email", "password"]
    });
    let csv = "Student ID,Email,Temporary Password\n";
    students.forEach((student) => {
      csv += `${student.studentId},${student.email},${student.password}
`;
    });
    res.setHeader("Content-Type", "text/csv");
    res.setHeader("Content-Disposition", `attachment; filename=advisor-${teacherId}-credentials.csv`);
    res.send(csv);
  } catch (error) {
    console.error("Download credentials error:", error);
    res.status(500).json({ error: "Failed to download credentials" });
  }
});
router17.post("/admin/register-student", verifyAdmin, async (req, res) => {
  try {
    const { email, password, studentId, displayName, emergencyContact, year } = req.body;
    const existingTeacher = await Teacher.findOne({ where: { email } });
    const existingStudent = await Student.findOne({ where: { email } });
    const existingParent = await Parent.findOne({ where: { email } });
    const existingAdmin = await Admin.findOne({ where: { email } });
    if (existingTeacher || existingStudent || existingParent || existingAdmin) {
      return res.status(400).json({ error: "User with this email already exists" });
    }
    const existingStudentId = await Student.findOne({ where: { studentId } });
    if (existingStudentId) {
      return res.status(400).json({ error: "Student ID already exists" });
    }
    const initialPwd = password || `Student-${Math.random().toString(36).slice(-8)}!`;
    const hashedPassword = await bcrypt.hash(initialPwd, 10);
    const userId = `student-${studentId}`;
    const student = await Student.create({
      userId,
      email,
      password: hashedPassword,
      displayName,
      studentId,
      emergencyContact,
      year
    });
    const activation = await createAndSendActivationLink(req, email, displayName, "student", userId, studentId);
    res.json({
      message: activation.mailResult.emailSent ? `Student account created successfully. Verification and change-password link sent to ${email}` : `Student account created successfully. Email delivery fallback active for ${email}`,
      emailSent: activation.mailResult.emailSent,
      student: {
        id: userId,
        email,
        displayName,
        studentId
      },
      resetLink: activation.resetLink,
      devCode: activation.code
    });
  } catch (error) {
    console.error("Register student error:", error);
    res.status(500).json({ error: "Failed to create student account" });
  }
});
router17.post("/admin/register-parent", verifyAdmin, async (req, res) => {
  try {
    const { email, password, studentId, displayName, emergencyContact } = req.body;
    const existingTeacher = await Teacher.findOne({ where: { email } });
    const existingStudent = await Student.findOne({ where: { email } });
    const existingParent = await Parent.findOne({ where: { email } });
    const existingAdmin = await Admin.findOne({ where: { email } });
    if (existingTeacher || existingStudent || existingParent || existingAdmin) {
      return res.status(400).json({ error: "User with this email already exists" });
    }
    const student = await Student.findOne({ where: { studentId } });
    if (!student) {
      return res.status(404).json({ error: "Student not found" });
    }
    const initialPwd = password || `Parent-${Math.random().toString(36).slice(-8)}!`;
    const hashedPassword = await bcrypt.hash(initialPwd, 10);
    const userId = `parent-${studentId}-${Date.now()}`;
    const parent = await Parent.create({
      userId,
      email,
      password: hashedPassword,
      displayName,
      linkedStudentIds: [studentId],
      emergencyContact
    });
    const activation = await createAndSendActivationLink(req, email, displayName, "parent", userId, studentId);
    res.json({
      message: activation.mailResult.emailSent ? `Parent account created successfully. Verification and change-password link sent to ${email}` : `Parent account created successfully. Email delivery fallback active for ${email}`,
      emailSent: activation.mailResult.emailSent,
      parent: {
        id: userId,
        email,
        displayName,
        studentId
      },
      resetLink: activation.resetLink,
      devCode: activation.code
    });
  } catch (error) {
    console.error("Register parent error:", error);
    res.status(500).json({ error: "Failed to create parent account" });
  }
});
router17.post("/send-verification-code", verifyAdmin, async (req, res) => {
  try {
    const { email, displayName } = req.body;
    if (!email || !email.includes("@")) {
      return res.status(400).json({ error: "Please provide a valid email address" });
    }
    const cleanEmail = email.trim().toLowerCase();
    const existingAdmin = await Admin.findOne({ where: { email: cleanEmail } });
    const existingTeacher = await Teacher.findOne({ where: { email: cleanEmail } });
    const existingStudent = await Student.findOne({ where: { email: cleanEmail } });
    const existingParent = await Parent.findOne({ where: { email: cleanEmail } });
    if (existingAdmin || existingTeacher || existingStudent || existingParent) {
      return res.status(400).json({ error: "User with this email already exists" });
    }
    const code = Math.floor(1e5 + Math.random() * 9e5).toString();
    const expiresAt = Date.now() + 10 * 60 * 1e3;
    await setAuthCode("verif_code", cleanEmail, {
      code,
      expiresAt,
      verified: false,
      displayName
    });
    const mailResult = await sendVerificationEmail({
      to: cleanEmail,
      code,
      name: displayName
    });
    res.json({
      message: mailResult.emailSent ? `Confirmation code sent to ${cleanEmail}` : `Confirmation code generated for ${cleanEmail} (email delivery fallback)`,
      email: cleanEmail,
      emailSent: mailResult.emailSent,
      devCode: mailResult.devCode
    });
  } catch (error) {
    console.error("Send verification code error:", error);
    res.status(500).json({ error: "Failed to send verification code" });
  }
});
router17.post("/verify-code", async (req, res) => {
  try {
    const { email, code } = req.body;
    if (!email || !code) {
      return res.status(400).json({ error: "Email and confirmation code are required" });
    }
    const cleanEmail = email.trim().toLowerCase();
    const record = await getAuthCode("verif_code", cleanEmail);
    if (!record) {
      return res.status(400).json({ error: "No confirmation code requested for this email. Please click Resend Code." });
    }
    if (Date.now() > record.expiresAt) {
      await deleteAuthCode("verif_code", cleanEmail);
      return res.status(400).json({ error: "Confirmation code has expired. Please request a new code." });
    }
    if (record.code !== code.trim()) {
      return res.status(400).json({ error: "Invalid confirmation code. Please check your email and try again." });
    }
    record.verified = true;
    await setAuthCode("verif_code", cleanEmail, record);
    res.json({
      verified: true,
      message: "Email address successfully verified!"
    });
  } catch (error) {
    console.error("Verify code error:", error);
    res.status(500).json({ error: "Failed to verify confirmation code" });
  }
});
router17.post("/register", verifyAdmin, async (req, res) => {
  try {
    const { email, password, role, displayName, studentId, emergencyContact, verificationCode } = req.body;
    if (!email || !password || !role) {
      return res.status(400).json({ error: "Missing required fields (email, password, role)" });
    }
    const cleanEmail = email.trim().toLowerCase();
    const existingAdmin = await Admin.findOne({ where: { email: cleanEmail } });
    const existingTeacher = await Teacher.findOne({ where: { email: cleanEmail } });
    const existingStudent = await Student.findOne({ where: { email: cleanEmail } });
    const existingParent = await Parent.findOne({ where: { email: cleanEmail } });
    if (existingAdmin || existingTeacher || existingStudent || existingParent) {
      return res.status(400).json({ error: "User with this email already exists" });
    }
    const record = await getAuthCode("verif_code", cleanEmail);
    if (verificationCode) {
      if (!record || record.code !== verificationCode.trim()) {
        return res.status(400).json({ error: "Invalid email confirmation code. Please verify the code sent to your email." });
      }
      if (Date.now() > record.expiresAt) {
        return res.status(400).json({ error: "Email confirmation code has expired. Please request a new code." });
      }
    } else if (!record || !record.verified) {
      return res.status(400).json({ error: "Email verification required. Please request and enter the 6-digit confirmation code sent to your email." });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const userId = `${role}-${Date.now()}`;
    let user;
    switch (role) {
      case "admin":
        user = await Admin.create({
          id: userId,
          email: cleanEmail,
          password: hashedPassword,
          displayName: displayName || "Admin"
        });
        break;
      case "teacher":
        user = await Teacher.create({
          userId,
          email: cleanEmail,
          password: hashedPassword,
          displayName: displayName || "Teacher",
          isApproved: true
        });
        break;
      case "student":
        user = await Student.create({
          userId,
          email: cleanEmail,
          password: hashedPassword,
          displayName: displayName || "Student",
          studentId: studentId || `STU-${Date.now()}`,
          emergencyContact
        });
        break;
      case "parent":
        user = await Parent.create({
          userId,
          email: cleanEmail,
          password: hashedPassword,
          displayName: displayName || "Parent",
          linkedStudentIds: studentId ? [studentId] : []
        });
        break;
      default:
        return res.status(400).json({ error: "Invalid role" });
    }
    await deleteAuthCode("verif_code", cleanEmail);
    const token = jwt.sign({ userId, role, email: cleanEmail }, getJwtSecret(), { expiresIn: "7d" });
    res.json({
      user: {
        id: userId,
        email: cleanEmail,
        role,
        displayName: user.displayName
      },
      token
    });
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({ error: "Registration failed" });
  }
});
router17.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Email or Student ID and password are required" });
    }
    const cleanInput = email.trim();
    const lowerInput = cleanInput.toLowerCase();
    let user = null;
    let role = "";
    let userId = "";
    const student = await Student.findOne({
      where: {
        [Op5.or]: [
          { email: lowerInput },
          { email: cleanInput },
          { studentId: cleanInput },
          { studentId: lowerInput },
          { userId: cleanInput }
        ]
      }
    });
    if (student) {
      user = student;
      role = "student";
      userId = student.userId;
    }
    if (!user) {
      const admin = await Admin.findOne({
        where: {
          [Op5.or]: [
            { email: lowerInput },
            { email: cleanInput },
            { id: cleanInput }
          ]
        }
      });
      if (admin) {
        user = admin;
        role = "admin";
        userId = admin.id;
      }
    }
    if (!user) {
      const teacher = await Teacher.findOne({
        where: {
          [Op5.or]: [
            { email: lowerInput },
            { email: cleanInput },
            { userId: cleanInput }
          ]
        }
      });
      if (teacher) {
        user = teacher;
        role = "teacher";
        userId = teacher.userId;
      }
    }
    if (!user) {
      const parent = await Parent.findOne({
        where: {
          [Op5.or]: [
            { email: lowerInput },
            { email: cleanInput },
            { userId: cleanInput }
          ]
        }
      });
      if (parent) {
        user = parent;
        role = "parent";
        userId = parent.userId;
      }
    }
    if (!user) {
      return res.status(401).json({ error: "Invalid credentials. Please verify your email or Student ID." });
    }
    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({ error: "Invalid credentials. Incorrect password." });
    }
    const token = jwt.sign({ userId, role, email: user.email }, getJwtSecret(), { expiresIn: "7d" });
    res.json({
      user: {
        id: userId,
        email: user.email,
        role,
        displayName: user.displayName,
        studentId: user.studentId,
        gradeLevel: user.gradeLevel || user.year,
        emergencyContact: user.emergencyContact
      },
      token
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ error: "Login failed" });
  }
});
router17.post("/forgot-password", async (req, res) => {
  try {
    const { email } = req.body;
    if (!email || !email.includes("@")) {
      return res.status(400).json({ error: "Please enter a valid institutional email address." });
    }
    const cleanEmail = email.trim().toLowerCase();
    let user = null;
    let role = "";
    let userId = "";
    const student = await Student.findOne({ where: { email: cleanEmail } });
    if (student) {
      user = student;
      role = "student";
      userId = student.userId;
    }
    if (!user) {
      const admin = await Admin.findOne({ where: { email: cleanEmail } });
      if (admin) {
        user = admin;
        role = "admin";
        userId = admin.id;
      }
    }
    if (!user) {
      const teacher = await Teacher.findOne({ where: { email: cleanEmail } });
      if (teacher) {
        user = teacher;
        role = "teacher";
        userId = teacher.userId;
      }
    }
    if (!user) {
      const parent = await Parent.findOne({ where: { email: cleanEmail } });
      if (parent) {
        user = parent;
        role = "parent";
        userId = parent.userId;
      }
    }
    if (!user) {
      return res.status(404).json({ error: "No account found matching this email address." });
    }
    const code = Math.floor(1e5 + Math.random() * 9e5).toString();
    const expiresAt = Date.now() + 15 * 60 * 1e3;
    await setAuthCode("reset_code", cleanEmail, {
      code,
      expiresAt,
      role,
      userId,
      displayName: user.displayName
    });
    const mailResult = await sendPasswordResetEmail({
      to: cleanEmail,
      code,
      name: user.displayName
    });
    res.json({
      message: mailResult.emailSent ? `Password reset instructions and verification code sent to ${cleanEmail}` : `Reset code generated for ${cleanEmail} (email delivery fallback)`,
      email: cleanEmail,
      emailSent: mailResult.emailSent,
      devCode: mailResult.devCode
    });
  } catch (error) {
    console.error("Forgot password error:", error);
    res.status(500).json({ error: "Failed to process password reset request." });
  }
});
router17.post("/reset-password", async (req, res) => {
  try {
    const { email, code, newPassword } = req.body;
    if (!email || !code || !newPassword) {
      return res.status(400).json({ error: "Email, reset code, and new password are required." });
    }
    if (newPassword.length < 6) {
      return res.status(400).json({ error: "Password must be at least 6 characters long." });
    }
    const cleanEmail = email.trim().toLowerCase();
    const record = await getAuthCode("reset_code", cleanEmail);
    if (!record) {
      return res.status(400).json({ error: "No password reset request found for this email. Please request a new code." });
    }
    if (Date.now() > record.expiresAt) {
      await deleteAuthCode("reset_code", cleanEmail);
      return res.status(400).json({ error: "Reset code has expired. Please request a new code." });
    }
    if (record.code !== code.trim()) {
      return res.status(400).json({ error: "Invalid reset code. Please check your email and try again." });
    }
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    switch (record.role) {
      case "student":
        await Student.update({ password: hashedPassword }, { where: { userId: record.userId } });
        break;
      case "admin":
        await Admin.update({ password: hashedPassword }, { where: { id: record.userId } });
        break;
      case "teacher":
        await Teacher.update({ password: hashedPassword }, { where: { userId: record.userId } });
        break;
      case "parent":
        await Parent.update({ password: hashedPassword }, { where: { userId: record.userId } });
        break;
    }
    await deleteAuthCode("reset_code", cleanEmail);
    res.json({
      success: true,
      message: "Your password has been successfully reset. You can now log in with your new credentials."
    });
  } catch (error) {
    console.error("Reset password error:", error);
    res.status(500).json({ error: "Failed to reset password. Please try again." });
  }
});
router17.get("/me", async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({ error: "Unauthorized" });
    }
    const token = authHeader.split(" ")[1];
    if (!token || token === "null" || token === "undefined") {
      return res.status(401).json({ error: "Unauthorized" });
    }
    const decoded = jwt.verify(token, getJwtSecret());
    let user = null;
    switch (decoded.role) {
      case "admin":
        user = await Admin.findByPk(decoded.userId);
        break;
      case "teacher":
        user = await Teacher.findByPk(decoded.userId);
        break;
      case "student":
        user = await Student.findByPk(decoded.userId);
        break;
      case "parent":
        user = await Parent.findByPk(decoded.userId);
        break;
    }
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    const userData = {
      id: decoded.userId,
      email: decoded.email,
      role: decoded.role,
      displayName: user.displayName,
      studentId: user.studentId,
      gradeLevel: user.gradeLevel || user.year,
      department: user.department,
      advisorName: user.advisorName,
      academicStanding: user.academicStanding,
      gpa: user.gpa
    };
    if (user.emergencyContact) {
      userData.emergencyContact = user.emergencyContact;
    }
    res.json({ user: userData });
  } catch (error) {
    res.status(401).json({ error: "Unauthorized" });
  }
});
var auth_default = router17;

// backend/routes/announcements.ts
import { Router as Router18 } from "express";
import jwt2 from "jsonwebtoken";
var router18 = Router18();
var JWT_SECRET = process.env.JWT_SECRET || "your-secret-key-change-in-production";
var inMemoryAnnouncements = [];
var inMemoryIdCounter = 1;
var initializeInMemoryData = () => {
  if (inMemoryAnnouncements.length === 0) {
    const now = /* @__PURE__ */ new Date();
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
        createdAt: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1e3).toISOString(),
        updatedAt: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1e3).toISOString()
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
        createdAt: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1e3).toISOString(),
        updatedAt: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1e3).toISOString()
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
        createdAt: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1e3).toISOString(),
        updatedAt: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1e3).toISOString()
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
        createdAt: new Date(now.getTime() - 12 * 60 * 60 * 1e3).toISOString(),
        updatedAt: new Date(now.getTime() - 12 * 60 * 60 * 1e3).toISOString()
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
        createdAt: new Date(now.getTime() - 2 * 60 * 60 * 1e3).toISOString(),
        updatedAt: new Date(now.getTime() - 2 * 60 * 60 * 1e3).toISOString()
      }
    ];
  }
};
initializeInMemoryData();
var verifyAuth = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({ error: "Unauthorized - no token" });
    }
    const token = authHeader.split(" ")[1];
    const decoded = jwt2.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ error: "Unauthorized - invalid token" });
  }
};
var isAdminOrTeacher = (role) => role === "admin" || role === "teacher";
var safeDBOperation = async (dbOperation, fallbackOperation) => {
  try {
    return await dbOperation(AnnouncementModel);
  } catch (dbError) {
    console.warn("Database unavailable for announcements, using in-memory storage:", dbError?.message || dbError);
    return fallbackOperation();
  }
};
router18.post("/", verifyAuth, async (req, res) => {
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
      async (AnnouncementModel2) => await AnnouncementModel2.create(payload),
      () => {
        const newAnnouncement = {
          ...payload,
          id: inMemoryIdCounter++,
          targetUserIds: payload.targetUserIds || [],
          isRead: [],
          createdAt: (/* @__PURE__ */ new Date()).toISOString(),
          updatedAt: (/* @__PURE__ */ new Date()).toISOString()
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
router18.get("/", verifyAuth, async (req, res) => {
  try {
    const result = await safeDBOperation(
      async (AnnouncementModel2) => await AnnouncementModel2.getAll(),
      () => {
        return [...inMemoryAnnouncements].sort(
          (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      }
    );
    res.json(result);
  } catch (error) {
    console.error("Get announcements error:", error);
    res.status(500).json({ error: "Failed to fetch announcements" });
  }
});
router18.get("/:id", verifyAuth, async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const result = await safeDBOperation(
      async (AnnouncementModel2) => await AnnouncementModel2.getById(id),
      () => inMemoryAnnouncements.find((a) => a.id === id) || null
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
router18.get("/sender/:senderId", verifyAuth, async (req, res) => {
  try {
    const { userId, role } = req.user;
    const senderId = req.params.senderId;
    if (role !== "admin" && senderId !== userId) {
      return res.status(403).json({ error: "Forbidden: cannot view other senders' announcements" });
    }
    const result = await safeDBOperation(
      async (AnnouncementModel2) => await AnnouncementModel2.getBySender(senderId),
      () => {
        return inMemoryAnnouncements.filter((a) => a.senderId === senderId).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      }
    );
    res.json(result);
  } catch (error) {
    console.error("Get sender announcements error:", error);
    res.status(500).json({ error: "Failed to fetch announcements" });
  }
});
router18.get("/user/:userId/:userType", verifyAuth, async (req, res) => {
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
      async (AnnouncementModel2) => await AnnouncementModel2.getForUser(userId, userType),
      () => {
        return inMemoryAnnouncements.filter((a) => {
          if (a.audience === "all") return true;
          if (userType === "student" && a.audience === "students") return true;
          if (userType === "student" && a.audience === "specific_student" && a.targetUserIds?.includes(userId)) return true;
          if (userType === "parent" && a.audience === "parents") return true;
          if (userType === "teacher" && a.audience === "teachers") return true;
          if (userType === "admin" && a.audience === "admins") return true;
          return false;
        }).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      }
    );
    res.json(result);
  } catch (error) {
    console.error("Get user announcements error:", error);
    res.status(500).json({ error: "Failed to fetch announcements" });
  }
});
router18.put("/:id", verifyAuth, async (req, res) => {
  try {
    const { userId, role } = req.user;
    const id = parseInt(req.params.id);
    const existing = await safeDBOperation(
      async (AnnouncementModel2) => await AnnouncementModel2.getById(id),
      () => inMemoryAnnouncements.find((a) => a.id === id) || null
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
      async (AnnouncementModel2) => await AnnouncementModel2.update(id, payload),
      () => {
        const idx = inMemoryAnnouncements.findIndex((a) => a.id === id);
        if (idx === -1) return null;
        inMemoryAnnouncements[idx] = {
          ...inMemoryAnnouncements[idx],
          ...payload,
          updatedAt: (/* @__PURE__ */ new Date()).toISOString()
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
router18.delete("/:id", verifyAuth, async (req, res) => {
  try {
    const { userId, role } = req.user;
    const id = parseInt(req.params.id);
    const existing = await safeDBOperation(
      async (AnnouncementModel2) => await AnnouncementModel2.getById(id),
      () => inMemoryAnnouncements.find((a) => a.id === id) || null
    );
    if (!existing) {
      return res.status(404).json({ error: "Announcement not found" });
    }
    if (role !== "admin" && existing.senderId !== userId) {
      return res.status(403).json({ error: "Forbidden: you can only delete your own announcements" });
    }
    const result = await safeDBOperation(
      async (AnnouncementModel2) => await AnnouncementModel2.delete(id),
      () => {
        const idx = inMemoryAnnouncements.findIndex((a) => a.id === id);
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
router18.post("/:id/read/:userId", verifyAuth, async (req, res) => {
  try {
    const { userId: requesterId, role } = req.user;
    const id = parseInt(req.params.id);
    const markUserId = req.params.userId;
    if (role !== "admin" && requesterId !== markUserId) {
      return res.status(403).json({ error: "Forbidden" });
    }
    const result = await safeDBOperation(
      async (AnnouncementModel2) => await AnnouncementModel2.markAsRead(id, markUserId),
      () => {
        const idx = inMemoryAnnouncements.findIndex((a) => a.id === id);
        if (idx === -1) return null;
        const isRead = inMemoryAnnouncements[idx].isRead || [];
        if (!isRead.includes(markUserId)) {
          isRead.push(markUserId);
          inMemoryAnnouncements[idx] = {
            ...inMemoryAnnouncements[idx],
            isRead,
            updatedAt: (/* @__PURE__ */ new Date()).toISOString()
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
var announcements_default = router18;

// backend/routes/gradeReports.ts
import { Router as Router19 } from "express";
var router19 = Router19();
router19.post("/", async (req, res) => {
  try {
    const report = await GradeReportModel.create(req.body);
    res.status(201).json(report);
  } catch (error) {
    res.status(500).json({ error: "Failed to create grade report" });
  }
});
router19.get("/", async (req, res) => {
  try {
    const reports = await GradeReportModel.getAll();
    res.json(reports);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch grade reports" });
  }
});
router19.get("/pending", async (req, res) => {
  try {
    const reports = await GradeReportModel.getPending();
    res.json(reports);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch pending grade reports" });
  }
});
router19.get("/teacher/:teacherId", async (req, res) => {
  try {
    const reports = await GradeReportModel.getByTeacher(req.params.teacherId);
    res.json(reports);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch grade reports" });
  }
});
router19.get("/student/:studentId", async (req, res) => {
  try {
    const reports = await GradeReportModel.getByStudent(req.params.studentId);
    res.json(reports);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch grade reports" });
  }
});
router19.get("/parent/:studentIds", async (req, res) => {
  try {
    const studentIds = req.params.studentIds.split(",");
    const reports = await GradeReportModel.getByParent(studentIds);
    res.json(reports);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch grade reports" });
  }
});
router19.get("/:id", async (req, res) => {
  try {
    const report = await GradeReportModel.getById(parseInt(req.params.id));
    if (!report) {
      return res.status(404).json({ error: "Grade report not found" });
    }
    res.json(report);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch grade report" });
  }
});
router19.put("/:id", async (req, res) => {
  try {
    const report = await GradeReportModel.update(parseInt(req.params.id), req.body);
    if (!report) {
      return res.status(404).json({ error: "Grade report not found" });
    }
    res.json(report);
  } catch (error) {
    res.status(500).json({ error: "Failed to update grade report" });
  }
});
router19.post("/:id/approve", async (req, res) => {
  try {
    const { adminId, visibleToStudent, visibleToParent } = req.body;
    await GradeReportModel.approve(
      parseInt(req.params.id),
      adminId,
      visibleToStudent,
      visibleToParent
    );
    res.json({ message: "Grade report approved successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to approve grade report" });
  }
});
router19.post("/:id/reject", async (req, res) => {
  try {
    const { remarks } = req.body;
    await GradeReportModel.reject(parseInt(req.params.id), remarks);
    res.json({ message: "Grade report rejected successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to reject grade report" });
  }
});
router19.delete("/:id", async (req, res) => {
  try {
    const deleted = await GradeReportModel.delete(parseInt(req.params.id));
    if (!deleted) {
      return res.status(404).json({ error: "Grade report not found" });
    }
    res.json({ message: "Grade report deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete grade report" });
  }
});
var gradeReports_default = router19;

// backend/routes/transportation.ts
import { Router as Router20 } from "express";
var router20 = Router20();
router20.get("/routes", async (req, res) => {
  try {
    const routes = await BusRoute.findAll({
      order: [["createdAt", "DESC"]]
    });
    const sanitized = routes.map((r) => {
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
router20.post("/routes", async (req, res) => {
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
      status: status || "Active"
    });
    res.status(201).json(newRoute);
  } catch (error) {
    console.error("Error creating bus route:", error);
    res.status(500).json({ error: "Failed to create bus route" });
  }
});
router20.put("/routes/:id", async (req, res) => {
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
router20.delete("/routes/:id", async (req, res) => {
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
router20.get("/assignments", async (req, res) => {
  try {
    const assignments = await BusAssignment.findAll({
      order: [["createdAt", "DESC"]]
    });
    res.json(assignments);
  } catch (error) {
    console.error("Error fetching bus assignments:", error);
    res.status(500).json({ error: "Failed to fetch bus assignments" });
  }
});
router20.post("/assignments", async (req, res) => {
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
      assignmentDate: assignmentDate || (/* @__PURE__ */ new Date()).toISOString().split("T")[0]
    });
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
router20.put("/assignments/:id", async (req, res) => {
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
router20.delete("/assignments/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const assignment = await BusAssignment.findByPk(id);
    if (!assignment) {
      return res.status(404).json({ error: "Assignment not found" });
    }
    const routeId = assignment.routeId;
    await assignment.destroy();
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
var transportation_default = router20;

// backend/routes/healthRecords.ts
import { Router as Router21 } from "express";
var router21 = Router21();
router21.get("/", async (req, res) => {
  try {
    const records = await HealthRecord.findAll({
      order: [["createdAt", "DESC"]]
    });
    res.json(records);
  } catch (error) {
    console.error("Error fetching health records:", error);
    res.status(500).json({ error: "Failed to fetch health records" });
  }
});
router21.get("/:id", async (req, res) => {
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
router21.post("/", async (req, res) => {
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
      notes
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
      lastCheckup: lastCheckup || (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
      notes: notes || ""
    });
    res.status(201).json(newRecord);
  } catch (error) {
    console.error("Error creating health record:", error);
    res.status(500).json({ error: "Failed to create health record" });
  }
});
router21.put("/:id", async (req, res) => {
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
router21.delete("/:id", async (req, res) => {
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
var healthRecords_default = router21;

// backend/routes/analytics.ts
import { Router as Router22 } from "express";
import { Op as Op6 } from "sequelize";
var router22 = Router22();
var safeCount = async (model, options) => {
  try {
    return await model.count(options);
  } catch {
    return 0;
  }
};
var safeFindAll = async (model, options) => {
  try {
    return await model.findAll(options);
  } catch {
    return [];
  }
};
router22.get("/overview", async (req, res) => {
  try {
    const [
      totalStudents,
      totalTeachers,
      registeredParents,
      activeAdmins,
      pendingGrades,
      approvedGrades,
      totalExams,
      libraryBooks,
      activeBuses,
      dailyRiders,
      healthAlerts,
      auditEvents,
      pendingLinks,
      gradeReports,
      gradesList,
      schedulesList,
      feesList
    ] = await Promise.all([
      safeCount(Student),
      safeCount(Teacher),
      safeCount(Parent),
      safeCount(Admin),
      safeCount(GradeReport, { where: { status: "pending" } }),
      safeCount(GradeReport, { where: { status: "approved" } }),
      safeCount(Exam),
      safeCount(Book),
      safeCount(BusRoute, { where: { status: "Active" } }),
      safeCount(BusAssignment),
      safeCount(HealthRecord),
      safeCount(AuditLog),
      safeCount(ParentStudentLink, { where: { isVerified: false } }),
      safeFindAll(GradeReport, { attributes: ["courseCode", "courseName"], raw: true }),
      safeFindAll(Grade, { attributes: ["courseId"], raw: true }),
      safeFindAll(Schedule, { attributes: ["courseId"], raw: true }),
      safeFindAll(Fee, { attributes: ["amount", "status"], raw: true })
    ]);
    const subjectSet = /* @__PURE__ */ new Set();
    gradeReports.forEach((r) => subjectSet.add(r.courseCode || r.courseName));
    gradesList.forEach((g) => subjectSet.add(g.courseId));
    schedulesList.forEach((s) => subjectSet.add(s.courseId));
    let feeTotalETB = 0;
    let feeCollectedETB = 0;
    for (const f of feesList) {
      const amt = Number(f.amount) || 0;
      feeTotalETB += amt;
      if (f.status === "paid") feeCollectedETB += amt;
    }
    const feeCollectionRate = feeTotalETB > 0 ? parseFloat((feeCollectedETB / feeTotalETB * 100).toFixed(1)) : 0;
    const activeUsers = totalStudents + totalTeachers + registeredParents + activeAdmins;
    res.json({
      totalStudents,
      totalTeachers,
      registeredParents,
      totalParents: registeredParents,
      activeAdmins,
      activeUsers,
      pendingGrades,
      approvedGrades,
      pendingExams: totalExams,
      totalExams,
      totalSubjects: subjectSet.size,
      totalSections: schedulesList.length,
      libraryBooks,
      activeBuses,
      dailyRiders,
      healthAlerts,
      auditEvents,
      pendingLinks,
      feeTotalETB,
      feeCollectedETB,
      feeCollectionRate
    });
  } catch (error) {
    console.error("Error in /api/analytics/overview:", error);
    res.status(500).json({ error: "Failed to fetch analytics overview" });
  }
});
router22.get("/admin-stats", async (req, res) => {
  try {
    const [
      totalStudents,
      totalTeachers,
      registeredParents,
      activeAdmins,
      pendingGrades,
      approvedGradesThisTerm,
      totalExams,
      totalAttendanceCount,
      presentAttendanceCount,
      feesList,
      allStudents,
      allGradeReports,
      allAttendance,
      pendingReportsRaw,
      libraryBooks,
      schedulesCount,
      auditEvents
    ] = await Promise.all([
      safeCount(Student),
      safeCount(Teacher),
      safeCount(Parent),
      safeCount(Admin),
      safeCount(GradeReport, { where: { status: "pending" } }),
      safeCount(GradeReport, { where: { status: "approved" } }),
      safeCount(Exam),
      safeCount(Attendance),
      safeCount(Attendance, { where: { status: "present" } }),
      safeFindAll(Fee, { raw: true }),
      safeFindAll(Student, { raw: true }),
      safeFindAll(GradeReport, { raw: true }),
      safeFindAll(Attendance, { raw: true }),
      safeFindAll(GradeReport, { where: { status: "pending" }, limit: 10, order: [["createdAt", "DESC"]], raw: true }),
      safeCount(Book),
      safeCount(Schedule),
      safeCount(AuditLog)
    ]);
    const termAttendanceRate = totalAttendanceCount > 0 ? parseFloat((presentAttendanceCount / totalAttendanceCount * 100).toFixed(1)) : null;
    let feeBilledETB = 0;
    let feeCollectedETB = 0;
    for (const f of feesList) {
      const amt = Number(f.amount) || 0;
      feeBilledETB += amt;
      if (f.status === "paid") feeCollectedETB += amt;
    }
    const feeCollectionRate = feeBilledETB > 0 ? parseFloat((feeCollectedETB / feeBilledETB * 100).toFixed(1)) : 0;
    const studentMap = /* @__PURE__ */ new Map();
    for (const s of allStudents) {
      if (s.userId) studentMap.set(s.userId, s);
      if (s.studentId) studentMap.set(s.studentId, s);
    }
    const studentScoresMap = /* @__PURE__ */ new Map();
    const studentFailingSubjects = /* @__PURE__ */ new Map();
    for (const r of allGradeReports) {
      const sid = r.studentId;
      const sc = Number(r.score);
      if (!Number.isNaN(sc)) {
        const arr = studentScoresMap.get(sid) || [];
        arr.push(sc);
        studentScoresMap.set(sid, arr);
        if (sc < 60) {
          const fails = studentFailingSubjects.get(sid) || [];
          fails.push(`${r.courseName} (${sc}%)`);
          studentFailingSubjects.set(sid, fails);
        }
      }
    }
    const atRiskList = [];
    for (const s of allStudents) {
      const scores = studentScoresMap.get(s.userId) || studentScoresMap.get(s.studentId) || [];
      const avgScore = scores.length > 0 ? scores.reduce((a, b) => a + b, 0) / scores.length : null;
      const fails = studentFailingSubjects.get(s.userId) || studentFailingSubjects.get(s.studentId) || [];
      const studAtt = allAttendance.filter(
        (a) => a.studentId === s.userId || a.studentId === s.studentId
      );
      const attRate = studAtt.length > 0 ? Math.round(studAtt.filter((a) => a.status === "present").length / studAtt.length * 100) : null;
      const unexcused = studAtt.filter((a) => a.status === "absent").length;
      const isWarning = s.academicStanding === "Academic Warning" || s.gpa != null && Number(s.gpa) < 2.5 || avgScore !== null && avgScore < 60 || fails.length > 0;
      if (isWarning) {
        const numericGrade = parseInt(String(s.year || "").replace(/\D/g, ""), 10) || null;
        atRiskList.push({
          id: s.userId,
          name: s.displayName || s.email,
          studentId: s.studentId || s.userId,
          grade: numericGrade,
          section: s.year || "N/A",
          stream: s.department || "General",
          attendanceRate: attRate,
          unexcusedAbsences: unexcused,
          gpa: avgScore !== null ? parseFloat(avgScore.toFixed(1)) : s.gpa != null ? parseFloat((Number(s.gpa) * 25).toFixed(1)) : null,
          primaryRiskReason: fails.length > 0 ? `Low assessment scores in ${fails.join(", ")}` : s.academicStanding || "Below minimum GPA threshold",
          failingSubjects: fails,
          riskLevel: avgScore !== null && avgScore < 50 ? "High" : "Moderate",
          parentName: "Guardian",
          parentPhone: s.emergencyContact || "Not on file"
        });
      }
    }
    const subjectAgg = /* @__PURE__ */ new Map();
    for (const r of allGradeReports) {
      const key = r.courseName || r.courseCode || "Unknown";
      const cur = subjectAgg.get(key) || { total: 0, passed: 0, sumScore: 0, code: r.courseCode || "" };
      const sc = Number(r.score) || 0;
      cur.total += 1;
      cur.sumScore += sc;
      if (sc >= 50) cur.passed += 1;
      subjectAgg.set(key, cur);
    }
    const subjectPassRates = Array.from(subjectAgg.entries()).map(([subject, val]) => {
      const passRate = Math.round(val.passed / val.total * 100);
      return {
        subject,
        passRate,
        avgScore: parseFloat((val.sumScore / val.total).toFixed(1)),
        stream: val.code || "Course",
        students: val.total,
        status: passRate < 65 ? "Critical" : passRate < 75 ? "Warning" : passRate < 85 ? "Watch" : "Good"
      };
    });
    const termAgg = /* @__PURE__ */ new Map();
    for (const r of allGradeReports) {
      const termKey = `${r.academicYear || ""} ${r.semester || "Current"}`.trim();
      const cur = termAgg.get(termKey) || { sum: 0, count: 0, passed: 0 };
      const sc = Number(r.score) || 0;
      cur.sum += sc;
      cur.count += 1;
      if (sc >= 50) cur.passed += 1;
      termAgg.set(termKey, cur);
    }
    const gradeTrendData = Array.from(termAgg.entries()).map(([term, val]) => ({
      term,
      average: parseFloat((val.sum / val.count).toFixed(1)),
      passRate: Math.round(val.passed / val.count * 100)
    }));
    const attMonthMap = /* @__PURE__ */ new Map();
    for (const a of allAttendance) {
      const d = new Date(a.date);
      const label = Number.isNaN(d.getTime()) ? String(a.date || "Term") : d.toLocaleDateString("en-US", { month: "short", year: "2-digit" });
      const cur = attMonthMap.get(label) || { total: 0, present: 0 };
      cur.total += 1;
      if (a.status === "present") cur.present += 1;
      attMonthMap.set(label, cur);
    }
    const attendanceTrend = Array.from(attMonthMap.entries()).map(([month, val]) => ({
      month,
      attendance: Math.round(val.present / val.total * 100),
      records: val.total
    }));
    const overallPassRate = allGradeReports.length > 0 ? parseFloat(
      (allGradeReports.filter((r) => Number(r.score) >= 50).length / allGradeReports.length * 100).toFixed(1)
    ) : null;
    res.json({
      totalStudents,
      totalTeachers,
      registeredParents,
      activeAdmins,
      pendingGrades,
      approvedGradesThisTerm,
      pendingExams: totalExams,
      totalAttendanceRecords: totalAttendanceCount,
      termAttendanceRate,
      feeCollectionRate,
      feeTotalETB: feeCollectedETB,
      feeBilledETB,
      overallPassRate,
      atRiskCount: atRiskList.length,
      atRiskList,
      subjectPassRates,
      gradeTrendData,
      attendanceTrend,
      pendingReports: pendingReportsRaw,
      libraryBooks,
      schedulesCount,
      auditEvents
    });
  } catch (error) {
    console.error("Error fetching live admin stats:", error);
    res.status(500).json({ error: "Failed to fetch live admin stats" });
  }
});
router22.get("/teacher-stats/:teacherId", async (req, res) => {
  try {
    const { teacherId } = req.params;
    const [
      teacherObj,
      assignedSchedules,
      teacherReports,
      allStudents,
      allAttendance
    ] = await Promise.all([
      Teacher.findOne({ where: { userId: teacherId } }),
      safeFindAll(Schedule, { where: { teacherId }, raw: true }),
      safeFindAll(GradeReport, { where: { teacherId }, raw: true }),
      safeFindAll(Student, { raw: true }),
      safeFindAll(Attendance, { raw: true })
    ]);
    const pendingGrades = teacherReports.filter((r) => r.status === "pending").length;
    const approvedGrades = teacherReports.filter((r) => r.status === "approved").length;
    const totalReports = teacherReports.length;
    const gradingCompletionRate = totalReports > 0 ? Math.round(approvedGrades / totalReports * 100) : 0;
    const classAverage = totalReports > 0 ? Math.round(
      teacherReports.reduce((sum, r) => sum + (Number(r.score) || 0), 0) / totalReports
    ) : null;
    const distinctStudents = new Set(teacherReports.map((r) => r.studentId));
    const distinctCourses = /* @__PURE__ */ new Set();
    assignedSchedules.forEach((s) => s.courseId && distinctCourses.add(s.courseId));
    teacherReports.forEach((r) => distinctCourses.add(r.courseCode || r.courseName));
    const courseAgg = /* @__PURE__ */ new Map();
    for (const s of assignedSchedules) {
      if (!courseAgg.has(s.courseId)) {
        courseAgg.set(s.courseId, {
          code: s.courseId,
          name: s.courseId,
          students: /* @__PURE__ */ new Set(),
          scores: [],
          approved: 0,
          total: 0
        });
      }
    }
    for (const r of teacherReports) {
      const key = r.courseCode || r.courseName;
      const cur = courseAgg.get(key) || {
        code: r.courseCode || key,
        name: r.courseName,
        students: /* @__PURE__ */ new Set(),
        scores: [],
        approved: 0,
        total: 0
      };
      cur.name = r.courseName || cur.name;
      cur.students.add(r.studentId);
      cur.scores.push(Number(r.score) || 0);
      cur.total += 1;
      if (r.status === "approved") cur.approved += 1;
      courseAgg.set(key, cur);
    }
    const courses = Array.from(courseAgg.values()).map((c, idx) => {
      const avg = c.scores.length > 0 ? Math.round(c.scores.reduce((a, b) => a + b, 0) / c.scores.length) : 0;
      const pct = c.total > 0 ? Math.round(c.approved / c.total * 100) : 0;
      return {
        id: `c-${idx}`,
        name: c.name,
        code: c.code,
        students: c.students.size,
        plannedLessons: c.total,
        completedLessons: c.approved,
        status: pct >= 80 ? "Ahead" : pct >= 50 ? "On Track" : "Needs Attention",
        averageScore: avg
      };
    });
    const courseCodes = Array.from(distinctCourses);
    const matchingAttendance = courseCodes.length > 0 ? allAttendance.filter((a) => courseCodes.includes(a.courseId)) : [];
    const attendanceRate = matchingAttendance.length > 0 ? parseFloat(
      (matchingAttendance.filter((a) => a.status === "present").length / matchingAttendance.length * 100).toFixed(1)
    ) : null;
    const studentMap = /* @__PURE__ */ new Map();
    for (const s of allStudents) {
      if (s.userId) studentMap.set(s.userId, s);
      if (s.studentId) studentMap.set(s.studentId, s);
    }
    const strugglingStudents = teacherReports.filter((r) => Number(r.score) < 50).map((r) => {
      const stu = studentMap.get(r.studentId);
      const stuAtt = allAttendance.filter(
        (a) => a.studentId === r.studentId || a.studentId === stu?.userId || a.studentId === stu?.studentId
      );
      const attPct = stuAtt.length > 0 ? Math.round(stuAtt.filter((a) => a.status === "present").length / stuAtt.length * 100) : null;
      return {
        id: String(r.id),
        name: stu?.displayName || r.studentId,
        studentId: stu?.studentId || r.studentId,
        section: stu?.year || "Assigned",
        subject: r.courseName,
        score: Number(r.score),
        attendanceRate: attPct,
        concern: r.remarks || `Scored ${r.score}% in ${r.courseName}`,
        status: "Under Review"
      };
    });
    res.json({
      teacherName: teacherObj?.displayName || "Faculty Member",
      activeClasses: distinctCourses.size,
      studentsTaught: distinctStudents.size,
      totalSchoolStudents: allStudents.length,
      syllabusCompletion: gradingCompletionRate,
      classAverage,
      pendingGrades,
      approvedGrades,
      attendanceRate,
      courses,
      strugglingStudents
    });
  } catch (error) {
    console.error("Error fetching teacher stats:", error);
    res.status(500).json({ error: "Failed to fetch teacher stats" });
  }
});
router22.get("/student-stats/:studentId", async (req, res) => {
  try {
    const { studentId } = req.params;
    const studentObj = await Student.findOne({
      where: {
        [Op6.or]: [{ userId: studentId }, { studentId }]
      }
    });
    const matchIds = Array.from(
      new Set([studentId, studentObj?.userId, studentObj?.studentId].filter(Boolean))
    );
    const [gradeReports, legacyGrades, attendanceRecords, assignments, exams, schedules, healthRecords, busAssignments] = await Promise.all([
      safeFindAll(GradeReport, { where: { studentId: matchIds, visibleToStudent: true, status: "approved" }, raw: true }),
      safeFindAll(Grade, { where: { studentId: matchIds }, raw: true }),
      safeFindAll(Attendance, { where: { studentId: matchIds }, raw: true }),
      safeFindAll(Assignment, { order: [["createdAt", "DESC"]], raw: true }),
      safeFindAll(Exam, { raw: true }),
      safeFindAll(Schedule, { raw: true }),
      studentObj?.displayName ? safeFindAll(HealthRecord, { where: { studentName: studentObj.displayName }, raw: true }) : Promise.resolve([]),
      studentObj?.displayName ? safeFindAll(BusAssignment, { where: { studentName: studentObj.displayName }, raw: true }) : Promise.resolve([])
    ]);
    const combinedResults = gradeReports.length > 0 ? gradeReports : legacyGrades;
    let averageScore = null;
    let calculatedGPA = studentObj?.gpa != null ? Number(studentObj.gpa) : null;
    if (combinedResults.length > 0) {
      averageScore = parseFloat(
        (combinedResults.reduce((sum, r) => sum + (Number(r.score) || 0), 0) / combinedResults.length).toFixed(1)
      );
      calculatedGPA = parseFloat((averageScore / 100 * 4).toFixed(2));
    }
    const totalAttendanceDays = attendanceRecords.length;
    const presentDays = attendanceRecords.filter((a) => a.status === "present").length;
    const attendanceRate = totalAttendanceDays > 0 ? parseFloat((presentDays / totalAttendanceDays * 100).toFixed(1)) : null;
    res.json({
      displayName: studentObj?.displayName || "Student",
      studentId: studentObj?.studentId || studentId,
      department: studentObj?.department || null,
      gradeLevel: studentObj?.year || null,
      advisorName: studentObj?.advisorName || null,
      emergencyContact: studentObj?.emergencyContact || null,
      gpa: calculatedGPA,
      averageScore,
      attendanceRate,
      presentDays,
      totalAttendanceDays,
      academicStanding: studentObj?.academicStanding || null,
      coursesCount: combinedResults.length,
      pendingTasksCount: assignments.length,
      examsCount: exams.length,
      schedule: schedules,
      exams,
      healthRecord: healthRecords[0] || null,
      transportAssignment: busAssignments[0] || null
    });
  } catch (error) {
    console.error("Error fetching student stats:", error);
    res.status(500).json({ error: "Failed to fetch student stats" });
  }
});
router22.get("/parent-stats/:parentId", async (req, res) => {
  try {
    const { parentId } = req.params;
    const parentObj = await Parent.findByPk(parentId);
    if (!parentObj) {
      return res.status(404).json({ error: "Parent not found" });
    }
    const rawLinked = parentObj.linkedStudentIds;
    const linkedIds = Array.isArray(rawLinked) ? rawLinked : typeof rawLinked === "string" ? (() => {
      try {
        return JSON.parse(rawLinked);
      } catch {
        return [];
      }
    })() : [];
    const childrenDetails = await Promise.all(
      linkedIds.map(async (id) => {
        const stu = await Student.findOne({
          where: { [Op6.or]: [{ userId: id }, { studentId: id }] },
          raw: true
        });
        if (!stu) return null;
        const matchIds = Array.from(new Set([id, stu.userId, stu.studentId].filter(Boolean)));
        const [reports, att, fees] = await Promise.all([
          safeFindAll(GradeReport, {
            where: { studentId: matchIds, visibleToParent: true, status: "approved" },
            order: [["createdAt", "DESC"]],
            raw: true
          }),
          safeFindAll(Attendance, { where: { studentId: matchIds }, raw: true }),
          safeFindAll(Fee, { where: { studentId: matchIds }, order: [["createdAt", "DESC"]], raw: true })
        ]);
        const avgScore = reports.length > 0 ? Math.round(reports.reduce((s, r) => s + (Number(r.score) || 0), 0) / reports.length) : null;
        const presentDays = att.filter((a) => a.status === "present").length;
        const attendanceRate = att.length > 0 ? parseFloat((presentDays / att.length * 100).toFixed(1)) : null;
        let feeBilled = 0;
        let feePaid = 0;
        for (const f of fees) {
          const amt = Number(f.amount) || 0;
          feeBilled += amt;
          if (f.status === "paid") feePaid += amt;
        }
        const outstandingBalance = feeBilled - feePaid;
        return {
          ...stu,
          gradeReports: reports,
          averageScore: avgScore,
          attendanceRate,
          presentDays,
          totalAttendanceDays: att.length,
          fees: {
            records: fees,
            totalBilled: feeBilled,
            totalPaid: feePaid,
            outstandingBalance,
            lastReceipt: fees.find((f) => f.status === "paid")?.transactionId || null
          }
        };
      })
    );
    res.json({
      parent: {
        userId: parentObj.userId,
        displayName: parentObj.displayName,
        email: parentObj.email
      },
      children: childrenDetails.filter(Boolean)
    });
  } catch (error) {
    console.error("Error fetching parent stats:", error);
    res.status(500).json({ error: "Failed to fetch parent stats" });
  }
});
var analytics_default = router22;

// backend/routes/calendar.ts
import { Router as Router23 } from "express";
var router23 = Router23();
router23.get("/", async (req, res) => {
  try {
    const events = await EventModel.list();
    res.json(events);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch events" });
  }
});
router23.get("/events", async (req, res) => {
  try {
    const events = await EventModel.list();
    res.json(events);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch events" });
  }
});
router23.post("/events", async (req, res) => {
  try {
    const { title, description, startDate, endDate, location, organizerId } = req.body;
    const newEvent = await Event.create({
      title: title || "New Academic Event",
      description: description || "School calendar event",
      startDate: startDate || (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
      endDate: endDate || startDate || (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
      location: location || "School Main Campus",
      organizerId: organizerId || "admin-1"
    });
    res.status(201).json(newEvent);
  } catch (error) {
    console.error("Create event error:", error);
    res.status(500).json({ error: "Failed to create event" });
  }
});
var calendar_default = router23;

// backend/routes/parents.ts
import { Router as Router24 } from "express";
var router24 = Router24();
router24.get("/:id", async (req, res) => {
  try {
    const parent = await ParentModel.getById(req.params.id);
    res.json(parent);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch parent" });
  }
});
var parents_default = router24;

// backend/routes/library.ts
import { Router as Router25 } from "express";
var router25 = Router25();
router25.get("/search", async (req, res) => {
  const query = req.query.q;
  try {
    const books = await BookModel.search(query);
    res.json(books);
  } catch (error) {
    res.status(500).json({ error: "Failed to search books" });
  }
});
var library_default = router25;

// backend/routes/appeals.ts
import { Router as Router26 } from "express";
var router26 = Router26();
router26.get("/student/:studentId", async (req, res) => {
  try {
    const appeals = await GradeAppealModel.getForStudent(req.params.studentId);
    res.json(appeals);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch appeals" });
  }
});
var appeals_default = router26;

// backend/routes/links.ts
import { Router as Router27 } from "express";
var router27 = Router27();
router27.get("/parent/:parentId", async (req, res) => {
  try {
    const links = await ParentStudentLinkModel.getLinksForParent(req.params.parentId);
    res.json(links);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch links" });
  }
});
var links_default = router27;

// backend/routes/alerts.ts
import { Router as Router28 } from "express";
var router28 = Router28();
router28.get("/", async (req, res) => {
  const role = req.query.role || "student";
  try {
    const alerts = await AlertModel.getRecent(role);
    res.json(alerts);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch alerts" });
  }
});
router28.post("/", async (req, res) => {
  try {
    const docRef = await AlertModel.create(req.body);
    res.json({ id: docRef.id });
  } catch (error) {
    res.status(500).json({ error: "Failed to create alert" });
  }
});
var alerts_default = router28;

// backend/routes/resources.ts
import { Router as Router29 } from "express";
var router29 = Router29();
router29.get("/", async (req, res) => {
  try {
    const resources = await ResourceMaterial.findAll({ order: [["createdAt", "DESC"]] });
    res.json(resources);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch resources" });
  }
});
router29.post("/", async (req, res) => {
  try {
    const resource = await ResourceMaterial.create({
      courseId: req.body.courseId || req.body.category || "General",
      teacherId: req.body.teacherId || "system",
      title: req.body.title,
      type: req.body.type || "document",
      url: req.body.url || "#",
      uploadedAt: req.body.uploadedAt || (/* @__PURE__ */ new Date()).toISOString().split("T")[0]
    });
    res.status(201).json(resource);
  } catch (error) {
    res.status(500).json({ error: "Failed to create resource" });
  }
});
router29.get("/course/:courseId", async (req, res) => {
  try {
    const resources = await ResourceMaterialModel.getForCourse(req.params.courseId);
    res.json(resources);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch resources" });
  }
});
var resources_default = router29;

// app.ts
dotenv3.config();
var app = express();
app.use(cors());
app.use(express.json());
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: (/* @__PURE__ */ new Date()).toISOString() });
});
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use("/api/admin-preferences", adminPreferences_default);
app.use("/api/audit", audit_default);
app.use("/api/messages", messages_default);
app.use("/api/notifications", notifications_default);
app.use("/api/settings", settings_default);
app.use("/api/attendance", attendance_default);
app.use("/api/grades", grades_default);
app.use("/api/ids", ids_default);
app.use("/api/reports", reports_default);
app.use("/api/students", students_default);
app.use("/api/teachers", teachers_default);
app.use("/api/admins", admins_default);
app.use("/api/exams", exams_default);
app.use("/api/assignments", assignments_default);
app.use("/api/fees", fees_default);
app.use("/api/schedule", schedule_default);
app.use("/api/auth", auth_default);
app.use("/api/announcements", announcements_default);
app.use("/api/grade-reports", gradeReports_default);
app.use("/api/transportation", transportation_default);
app.use("/api/health-records", healthRecords_default);
app.use("/api/analytics", analytics_default);
app.use("/api/calendar", calendar_default);
app.use("/api/parents", parents_default);
app.use("/api/library", library_default);
app.use("/api/appeals", appeals_default);
app.use("/api/links", links_default);
app.use("/api/alerts", alerts_default);
app.use("/api/resources", resources_default);
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({
    error: err?.message || "Internal server error"
  });
});
var app_default = app;

// serverless.ts
function handler(req, res) {
  if (req.url && !req.url.startsWith("/api")) {
    req.url = `/api${req.url}`;
  }
  return app_default(req, res);
}
export {
  handler as default
};
