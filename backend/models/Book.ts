import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { DataTypes, Model, Op } = require("sequelize");
import { sequelize } from "../config/mysql";

export interface BookAttributes {
  id?: number;
  isbn: string;
  title: string;
  author: string;
  category: string;
  availableCopies: number;
  totalCopies: number;
}

export class Book extends Model<BookAttributes> implements BookAttributes {
  public id!: number;
  public isbn!: string;
  public title!: string;
  public author!: string;
  public category!: string;
  public availableCopies!: number;
  public totalCopies!: number;
}

Book.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    isbn: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    author: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    category: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    availableCopies: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    totalCopies: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "Book",
    tableName: "books",
    timestamps: true,
  }
);

export const BookModel = {
  getById: async (id: string | number) => {
    return await Book.findByPk(id);
  },
  search: async (term: string) => {
    return await Book.findAll({
      where: {
        title: {
          [Op.like]: `%${term}%`,
        },
      },
    });
  }
};
