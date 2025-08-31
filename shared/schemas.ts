import { z } from 'zod';

export const RegisterUserSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters long"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters long"),
});

export const LoginUserSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters long"),
});

export const VerifyEmailSchema = z.object({
  code: z.string().length(6, "Verification code must be 6 characters long"),
});

export const VerifyPhoneSchema = z.object({
  code: z.string().length(6, "Verification code must be 6 characters long"),
});

export const ForgotPasswordSchema = z.object({
  email: z.string().email("Invalid email address"),
});

export const ResetPasswordSchema = z.object({
  token: z.string(),
  newPassword: z.string().min(8, "Password must be at least 8 characters long"),
});

export const UpdateUserSchema = z.object({
  firstName: z.string().optional(),
  lastName: z.string().optional(),
  phone: z.string().optional(),
  bio: z.string().optional(),
});

export const CreateOrgSchema = z.object({
  name: z.string().min(3, "Organization name must be at least 3 characters long"),
  slug: z.string().min(3, "Slug must be at least 3 characters long"),
  description: z.string().optional(),
  website: z.string().url("Invalid URL").optional(),
  industry: z.string().optional(),
  size: z.enum(["STARTUP", "SMALL", "MEDIUM", "LARGE", "ENTERPRISE"]).optional(),
});

export const UpdateOrgSchema = z.object({
  name: z.string().min(3, "Organization name must be at least 3 characters long").optional(),
  description: z.string().optional(),
  website: z.string().url("Invalid URL").optional(),
  industry: z.string().optional(),
  size: z.enum(["STARTUP", "SMALL", "MEDIUM", "LARGE", "ENTERPRISE"]).optional(),
});

export const CreateOpportunitySchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters long"),
  description: z.string().min(10, "Description must be at least 10 characters long"),
  requirements: z.string().optional(),
  location: z.string().optional(),
  salaryMin: z.number().optional(),
  salaryMax: z.number().optional(),
  currency: z.enum(["NGN", "USD", "EUR", "GBP"]).optional(),
  type: z.enum(["FULL_TIME", "PART_TIME", "CONTRACT", "INTERNSHIP"]).optional(),
  remote: z.boolean().optional(),
  orgId: z.string().uuid("Invalid organization ID"),
});

export const CreateApplicationSchema = z.object({
  opportunityId: z.string().uuid("Invalid opportunity ID"),
  coverLetter: z.string().optional(),
  resumeUrl: z.string().url("Invalid URL").optional(),
});

export const CreateTalentProfileSchema = z.object({
  headline: z.string().min(3, "Professional title must be at least 3 characters long"),
  bio: z.string().min(10, "Professional bio must be at least 10 characters long"),
  skills: z.string().optional(), // Comma-separated list
  experience: z.string().optional(),
  education: z.string().optional(),
  portfolioUrl: z.string().url("Invalid URL").optional(),
  githubUrl: z.string().url("Invalid URL").optional(),
  linkedinUrl: z.string().url("Invalid URL").optional(),
  hourlyRate: z.number().optional(),
  currency: z.enum(["NGN", "USD"]).optional(),
  available: z.boolean().optional(),
});

export const CreateReportSchema = z.object({
  type: z.enum(["SPAM", "HARASSMENT", "INAPPROPRIATE_CONTENT", "FRAUD", "OTHER"]),
  reason: z.string().min(10, "Reason must be at least 10 characters long"),
  reportedUserId: z.string().uuid("Invalid user ID").optional(),
  reportedContentId: z.string().uuid("Invalid content ID").optional(),
});

export const CreateMentorshipSchema = z.object({
  title: z.string().min(3, "Mentorship title must be at least 3 characters long"),
  description: z.string().min(10, "Description must be at least 10 characters long"),
  expertise: z.string().optional(), // Comma-separated list
  duration: z.number().optional(),
  price: z.number().optional(),
  currency: z.enum(["NGN", "USD"]).optional(),
  type: z.enum(["ONE_ON_ONE", "GROUP", "WORKSHOP"]).optional(),
});
