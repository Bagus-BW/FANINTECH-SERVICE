import swaggerJsdoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import { Application } from "express";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Booklist API",
      version: "1.0.0",
      description: "API documentation for Booklist application using DDD pattern",
      contact: {
        name: "API Support",
        email: "support@booklist.com",
      },
    },
    servers: [
      {
        url: "http://localhost:3000/api",
        description: "Development server",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
          description: "Enter your JWT token",
        },
      },
      schemas: {
        SuccessResponse: {
          type: "object",
          properties: {
            success: {
              type: "boolean",
              example: true,
            },
            code: {
              type: "integer",
              example: 200,
            },
            status: {
              type: "string",
              example: "OK",
            },
            message: {
              type: "string",
              example: "Success",
            },
            data: {
              type: "object",
              nullable: true,
            },
          },
        },
        PaginationResponse: {
          type: "object",
          properties: {
            success: {
              type: "boolean",
              example: true,
            },
            code: {
              type: "integer",
              example: 200,
            },
            status: {
              type: "string",
              example: "OK",
            },
            message: {
              type: "string",
              example: "Success",
            },
            data: {
              type: "array",
              items: {
                type: "object",
              },
            },
            pagination: {
              type: "object",
              properties: {
                page: {
                  type: "integer",
                  example: 1,
                },
                size: {
                  type: "integer",
                  example: 10,
                },
                total_pages: {
                  type: "integer",
                  example: 5,
                },
                total_items: {
                  type: "integer",
                  example: 50,
                },
              },
            },
          },
        },
        ErrorResponse: {
          type: "object",
          properties: {
            success: {
              type: "boolean",
              example: false,
            },
            code: {
              type: "integer",
              example: 400,
            },
            status: {
              type: "string",
              example: "Bad Request",
            },
            message: {
              type: "string",
              example: "Error message",
            },
            errors: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  field: {
                    type: "string",
                    example: "email",
                  },
                  message: {
                    type: "string",
                    example: "Email is required",
                  },
                },
              },
            },
            data: {
              type: "object",
              nullable: true,
              example: null,
            },
          },
        },
      },
    },
    tags: [
      {
        name: "Authentication",
        description: "Authentication endpoints",
      },
      {
        name: "Users",
        description: "User management endpoints",
      },
      {
        name: "Books",
        description: "Book management endpoints",
      },
    ],
    security: [
      {
        bearerAuth: [],
      },
    ],
  },
  // Path ke semua file untuk auto-generate docs
  apis: [
    "./src/domain/*/controllers/*.ts",
    "./src/domain/*/entities/*.ts",
    "./src/routes.ts",
  ],
};

const specs = swaggerJsdoc(options);

export const setupSwagger = (app: Application) => {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs, {
    customCss: ".swagger-ui .topbar { display: none }",
    customSiteTitle: "Booklist API Documentation",
    swaggerOptions: {
      persistAuthorization: true,
      displayRequestDuration: true,
      docExpansion: "none",
      filter: true,
      showRequestHeaders: true,
    },
  }));

  // JSON endpoint
  app.get("/api-docs.json", (req, res) => {
    res.setHeader("Content-Type", "application/json");
    res.send(specs);
  });
};