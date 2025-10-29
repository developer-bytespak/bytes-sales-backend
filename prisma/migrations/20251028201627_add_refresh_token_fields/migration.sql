-- DropForeignKey
ALTER TABLE "public"."calls" DROP CONSTRAINT "calls_leadId_fkey";

-- DropForeignKey
ALTER TABLE "public"."calls" DROP CONSTRAINT "calls_userId_fkey";

-- DropForeignKey
ALTER TABLE "public"."contacts" DROP CONSTRAINT "contacts_leadId_fkey";

-- DropForeignKey
ALTER TABLE "public"."contacts" DROP CONSTRAINT "contacts_userId_fkey";

-- DropForeignKey
ALTER TABLE "public"."deals" DROP CONSTRAINT "deals_contactId_fkey";

-- DropForeignKey
ALTER TABLE "public"."deals" DROP CONSTRAINT "deals_userId_fkey";

-- DropForeignKey
ALTER TABLE "public"."email_templates" DROP CONSTRAINT "email_templates_userId_fkey";

-- DropForeignKey
ALTER TABLE "public"."emails" DROP CONSTRAINT "emails_leadId_fkey";

-- DropForeignKey
ALTER TABLE "public"."emails" DROP CONSTRAINT "emails_userId_fkey";

-- DropForeignKey
ALTER TABLE "public"."leads" DROP CONSTRAINT "leads_uploadBatchId_fkey";

-- DropForeignKey
ALTER TABLE "public"."leads" DROP CONSTRAINT "leads_userId_fkey";

-- DropForeignKey
ALTER TABLE "public"."uploads" DROP CONSTRAINT "uploads_userId_fkey";

-- AlterTable
ALTER TABLE "users" ADD COLUMN     "refreshToken" TEXT,
ADD COLUMN     "refresh_token_expires_at" TIMESTAMP(3);
