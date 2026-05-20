import swaggerJsdoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "High School Management API",
      version: "1.0.0",
      description: "API documentation for the core infrastructure",
    },
    servers: [
      {
        url: "http://localhost:3000",
        description: "Development server",
      },
    ],
  },
  apis: ["./server.ts", "./backend/routes/*.ts"],
};

export const swaggerSpec = swaggerJsdoc(options);
