import swaggerJsdoc from "swagger-jsdoc";
import * as fs from "node:fs"

const options = {
    definition: {
        openapi: "3.0.3",
        info: {
            title: "Voisinator API",
            version: "1.0.0",
            description: "Documentation de l'API Voisinator",
        },
        servers: [
            {
                url: "http://localhost:3001",
                description: "Development server",
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT",
                },
            },
        },
    },
    apis: [
        "./src/controllers/**/*.js",
        "./src/middlewares/**/*.js",
        "./src/models/**/*.js",
        "./src/routes/**/*.js",
        "./src/docs/*.yaml",
        "./src/validators/**/*.js",
    ],
};

export const swaggerSpec = swaggerJsdoc(options);

fs.writeFileSync(
    "./swagger/spec.json",
    JSON.stringify(swaggerSpec, null, 2)
);