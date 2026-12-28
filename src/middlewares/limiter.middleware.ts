import { rateLimit } from 'express-rate-limit'

const options = {
    windowMs: 15 * 60 * 1000, // 15 minutes
    standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
    legacyHeaders: false, // Disable the `X-RateLimit-*` headers
    message: { status: 'warning', message: 'Too many requests, please try again later' },
}

// Every request, per IP.
export const apiLimiter = rateLimit({ ...options, limit: 1000 })

// Endpoints that check a password, code or reset token: slows down guessing.
export const credentialLimiter = rateLimit({ ...options, limit: 50 })