/*
  Warnings:

  - Added the required column `status` to the `transactions` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "statusTransaction" AS ENUM ('WAITING_FOR_PAYMENT', 'PAID', 'CANCELLED');

-- AlterTable
ALTER TABLE "transactions" ADD COLUMN     "status" "statusTransaction" NOT NULL;
