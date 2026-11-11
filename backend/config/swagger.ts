let swaggerSpec: any;

const fallbackSpec = {
  openapi: "3.0.0",
  info: {
    title: "High School Management API",
    version: "1.0.0",
    description: "API documentation for the core infrastructure",
  },
  paths: {},
};

try {
  const swaggerJsdoc = require("swagger-jsdoc");
  const options = {
    definition: fallbackSpec.info,
    apis: ["./server.ts", "./backend/routes/*.ts"],
  };
  swaggerSpec = swaggerJsdoc(options);
} catch (e) {
  swaggerSpec = fallbackSpec;
}

export { swaggerSpec };
