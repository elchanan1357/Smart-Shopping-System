import config from "root/utils/config.js";
import express from "express";
import prisma from "./postgresql-provider/postgres.provider.js";

const main = async () => {
    const app = express();
    try {
        await prisma.$connect();
        console.log('Connected to PostgreSQL via Prisma');
        app.listen(config.port, () => {
            console.log(`Server running on port ${config.port}`);
        });
    } catch (error) {
        console.error('Failed to start:', error);
    }
};

async function cleanup(exitCode: number = 0) {
    try {
        await prisma.$disconnect();
        console.log('Disconnected from PostgreSQL');
    } catch (error) {
        console.error('Failed to disconnect from Postgresql:', error);
    } finally {
        process.exit(exitCode);
    }
}

process.on('SIGINT', () => {
    cleanup(0);
});

process.on('SIGTERM', () => {
    cleanup(0);
});

main();
