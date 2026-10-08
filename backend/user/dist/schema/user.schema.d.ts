import { z } from 'zod';
export declare const loginSchema: z.ZodObject<{
    email: z.ZodPipe<z.ZodString, z.ZodEmail>;
}, z.core.$strip>;
export declare const verifyOtpSchema: z.ZodObject<{
    email: z.ZodPipe<z.ZodString, z.ZodEmail>;
    otp: z.ZodString;
}, z.core.$strip>;
//# sourceMappingURL=user.schema.d.ts.map