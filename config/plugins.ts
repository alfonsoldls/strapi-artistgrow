import { env } from '@strapi/utils';

export default ({ env }) => ({
    upload: {
        config: {
            provider: 'cloudinary',
            providerOptions: {
                cloud_name: env('CLOUDINARY_NAME'),
                api_key: env('CLOUDINARY_KEY'),
                api_secret: env('CLOUDINARY_SECRET'),
            },
            actionOptions: {
                upload: {},
                delete: {},
            },
        },
    },
    // AÑADE ESTA SECCIÓN NUEVA:
    'users-permissions': {
        config: {
            jwtSecret: env('JWT_SECRET'),
        },
    },
});