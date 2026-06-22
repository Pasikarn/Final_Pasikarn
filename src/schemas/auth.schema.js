import z, { email } from "zod";

const passwordSchema = z
  .string("PasswordHash must be a string")
  .regex(
    /^[0-9a-zA-z]{6,}$/,
    "Password must have at least 6 characters and contain only letter and number",
  );

export const registerSchema = z
  .object({
    email: z.email("Invalid email address"),
    passwordHash: passwordSchema,
    name: z.string().optional,
  })
  //   .refine((value) => value.password === value.confirm, {
  //     error: "Password and confirm password did not match",
  //     path: ["confirm"],
  //   })
  .transform(({ ...data }) => data);

export const loginSchema = z.object({
  email: z.email("Invalid email address"),
  passwordHash: z
    .string("Password must be a string")
    .min(1, "Password is require"),
});
