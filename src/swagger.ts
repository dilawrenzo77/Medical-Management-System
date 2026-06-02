// swagger.js
import swaggerJsdoc from "swagger-jsdoc";

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Medical Management System API',
            version: '1.0.0',
            description: `
                Robust Medical API for managing patients, appointments, prescriptions, labs, 
                and analytics in a medical system.
            `
        },
        servers: [
            {
                url: 'http://localhost:3000/',  // Changed to match your versioned routes
                description: 'Local Development'
            },
            {
                url: process.env.PRODUCTION_URL as string,
                description: 'Deployed system'
            }
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT'
                }
            }
        },
        security: [{
            bearerAuth: []
        }]
    },
    apis: ['./src/routes/**/*.ts'],
};

const swaggerSpec = swaggerJsdoc(options); // Pass options here!

export default swaggerSpec;