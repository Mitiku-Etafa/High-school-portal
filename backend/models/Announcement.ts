import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { DataTypes, Model, Op } = require("sequelize");
import { sequelize } from "../config/mysql";

export type AnnouncementType = 
  | "parent_meeting" 
  | "teacher_meeting" 
  | "student_meeting" 
  | "all_meeting" 
  | "registration" 
  | "other";

export type AnnouncementAudience = 
  | "parents" 
  | "teachers" 
  | "students" 
  | "admins"
  | "all" 
  | "specific_student";

export interface AnnouncementAttributes {
  id?: number;
  senderId: string;
  senderType: "admin" | "teacher";
  title: string;
  content: string;
  type: AnnouncementType;
  audience: AnnouncementAudience;
  targetUserIds?: string[];
  isRead?: string[];
}

export class Announcement extends Model<AnnouncementAttributes> implements AnnouncementAttributes {
  public id!: number;
  public senderId!: string;
  public senderType!: "admin" | "teacher";
  public title!: string;
  public content!: string;
  public type!: AnnouncementType;
  public audience!: AnnouncementAudience;
  public targetUserIds!: string[];
  public isRead!: string[];
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Announcement.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    senderId: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    senderType: {
      type: DataTypes.ENUM("admin", "teacher"),
      allowNull: false,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    type: {
      type: DataTypes.ENUM(
        "parent_meeting",
        "teacher_meeting",
        "student_meeting",
        "all_meeting",
        "registration",
        "other"
      ),
      allowNull: false,
    },
    audience: {
      type: DataTypes.ENUM(
        "parents",
        "teachers",
        "students",
        "admins",
        "all",
        "specific_student"
      ),
      allowNull: false,
    },
    targetUserIds: {
      type: DataTypes.JSON,
      allowNull: true,
      defaultValue: [],
      get(this: any): string[] {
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
      set(this: any, val: any) {
        this.setDataValue(
          "targetUserIds",
          typeof val === "string" ? val : JSON.stringify(val || [])
        );
      },
    },
    isRead: {
      type: DataTypes.JSON,
      allowNull: true,
      defaultValue: [],
      get(this: any): string[] {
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
      set(this: any, val: any) {
        this.setDataValue(
          "isRead",
          typeof val === "string" ? val : JSON.stringify(val || [])
        );
      },
    },
  },
  {
    sequelize,
    modelName: "Announcement",
    tableName: "announcements",
    timestamps: true,
  }
);

export const AnnouncementModel = {
  create: async (data: AnnouncementAttributes) => {
    return await Announcement.create(data);
  },

  getAll: async () => {
    return await Announcement.findAll({
      order: [["createdAt", "DESC"]],
    });
  },

  getById: async (id: number) => {
    return await Announcement.findByPk(id);
  },

  getBySender: async (senderId: string) => {
    return await Announcement.findAll({
      where: { senderId },
      order: [["createdAt", "DESC"]],
    });
  },

  getForUser: async (userId: string, userType: "student" | "parent" | "teacher" | "admin") => {
    const whereClause: any = {
      [Op.or]: [
        { audience: "all" },
      ],
    };

    if (userType === "student") {
      whereClause[Op.or].push(
        { audience: "students" },
        {
          audience: "specific_student",
          [Op.and]: [
            sequelize.where(
              sequelize.fn("JSON_CONTAINS", sequelize.col("targetUserIds"), JSON.stringify(userId)),
              1
            ),
          ],
        }
      );
    } else if (userType === "parent") {
      whereClause[Op.or].push({ audience: "parents" });
    } else if (userType === "teacher") {
      whereClause[Op.or].push({ audience: "teachers" });
    } else if (userType === "admin") {
      whereClause[Op.or].push({ audience: "admins" });
    }

    return await Announcement.findAll({
      where: whereClause,
      order: [["createdAt", "DESC"]],
    });
  },

  update: async (id: number, data: Partial<AnnouncementAttributes>) => {
    const announcement = await Announcement.findByPk(id);
    if (announcement) {
      return await announcement.update(data);
    }
    return null;
  },

  delete: async (id: number) => {
    const announcement = await Announcement.findByPk(id);
    if (announcement) {
      await announcement.destroy();
      return true;
    }
    return false;
  },

  markAsRead: async (id: number, userId: string) => {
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
  },
};
