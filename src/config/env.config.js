import dotenv from 'dotenv';

// Cargamos las variables de entorno
dotenv.config();

// Definimos cuáles son obligatorias para que la app funcione
const requiredEnvVars = ['PORT', 'MONGODB_URI', 'NODE_ENV'];

// Patrón Fail-Fast: Si falta alguna, lanzamos error descriptivo y la app no arranca
requiredEnvVars.forEach((envVar) => {
    if (!process.env[envVar]) {
        throw new Error(`[ERROR AL ARRANCAR] Falta la variable de entorno crítica: ${envVar}`);
    }
});

// Exportamos un objeto limpio y congelado
export const config = Object.freeze({
    port: process.env.PORT,
    mongoUri: process.env.MONGODB_URI,
    nodeEnv: process.env.NODE_ENV,
}); 