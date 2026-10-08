import { z } from 'zod';
export const loginSchema = z.object({
    email: z.string().trim().toLowerCase().pipe(z.email({ error: "Invalid email address" })),
});
export const verifyOtpSchema = z.object({
    email: z.string().trim().toLowerCase().pipe(z.email({ error: "Invalid email address" })),
    otp: z.string().length(6).regex(/^\d+$/),
});
//# sourceMappingURL=user.schema.js.map