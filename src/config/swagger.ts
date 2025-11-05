import swaggerJSDoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import { Application } from 'express';

const options: swaggerJSDoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'RESTful API with Node, Express, TypeScript and MongoDB',
      version: '1.0.0',
      description: 'API documentation for Users, Events, Business and Ratings management',
    },
    servers: [
      {
        url: 'http://localhost:3000',
      },
    ],
    tags: [
      {
        name: 'Users',
        description: 'User management endpoints'
      },
      {
        name: 'Events',
        description: 'Event management endpoints'
      },
      {
        name: 'Business',
        description: 'Business management endpoints'
      },
      {
        name: 'Authentication',
        description: 'Authentication and authorization endpoints'
      },
      {
        name: 'Administration - Users',
        description: 'Admin-only user management endpoints'
      },
      {
        name: 'Administration - Events',
        description: 'Admin and manager event management endpoints'
      },
      {
        name: 'Administration - Business',
        description: 'Admin and manager business management endpoints'
      },
      {
        name: 'Ratings',
        description: 'Event ratings system endpoints'
      }
    ],
  },
  apis: [
    './src/routes/userRoutes.ts',
    './src/routes/eventRoutes.ts', 
    './src/routes/businessRoutes.ts',
    './src/routes/ratingRoutes.ts',
    'src/routes/ratingRoutes.ts'
  ],
};

const swaggerSpec = swaggerJSDoc(options);

export default swaggerSpec;

export function setupSwagger(app: Application): void {
    console.log('Setting up Swagger');
    app.use('/Swagger', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
}