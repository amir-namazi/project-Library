import { z } from "zod";

export const BookSchema = z.object({
  title: z.string().min(2, "اسم کتاب معتبر نیست"),
  publisher: z.string().min(2, "انتشارات معتبر نیست"),
//   image: z.string().url("لینک عکس معتبر نیست"),
  author: z.string().min(10, "آیدی نویسنده اشتباه است")
});

export type BookType = z.infer<typeof BookSchema>;
