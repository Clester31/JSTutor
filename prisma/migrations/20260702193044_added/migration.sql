/*
  Warnings:

  - Added the required column `summary` to the `Problem` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Problem" ADD COLUMN     "exampleOutput" TEXT[],
ADD COLUMN     "summary" TEXT NOT NULL;
