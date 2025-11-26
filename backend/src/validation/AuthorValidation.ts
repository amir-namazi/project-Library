import { z } from "zod";

export const AuthorSchema = z.object({
  name: z.string().min(2, "اسم خیلی کوتاه است"),
  gender: z.enum(["male", "famel"], { message: "جنسیت باید male یا famel باشد" }),
  age: z.number().min(1, "سن معتبر نیست")
});

export type AuthorType = z.infer<typeof AuthorSchema>;
