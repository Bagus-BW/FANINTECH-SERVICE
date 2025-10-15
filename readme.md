# Backend Service - Fanintech

This is the backend service for Fanintech, built with **Express.js**, **TypeScript**, **Drizzle ORM**, and **PostgreSQL**. It provides APIs for authentication, user management, and book management.

## Install dependencies
- pnpm install

## Run the service
- pnpm run dev

## Generate Drizzle types (do this before running migrations or pushing):
- npx drizzle-kit generate or pnpm drizzle-kit generate

## Run Drizzle migrations:
- npx drizzle-kit migrate dev