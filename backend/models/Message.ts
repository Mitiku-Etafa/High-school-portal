import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { DataTypes, Model, Op } = require("sequelize");
import { sequelize } from "../config/mysql";

export interface MessageAttributes {
  id?: number;
  senderId: string;
  receiverId: string;
  content: string;
  isRead: boolean;
}

export class Message extends Model<MessageAttributes> implements MessageAttributes {
  public id!: number;
  public senderId!: string;
  public receiverId!: string;
  public content!: string;
  public isRead!: boolean;
}

Message.init(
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
    receiverId: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    isRead: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
  },
  {
    sequelize,
    modelName: "Message",
    tableName: "messages",
    timestamps: true,
  }
);

export const MessageModel = {
  getBetweenUsers: async (userA: string, userB: string) => {
    return await Message.findAll({
      where: {
        [Op.or]: [
          { senderId: userA, receiverId: userB },
          { senderId: userB, receiverId: userA },
        ],
      },
      order: [["createdAt", "ASC"]],
    });
  }
};
