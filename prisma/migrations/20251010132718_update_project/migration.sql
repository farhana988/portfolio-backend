/*
  Warnings:

  - The `technologies` column on the `Project` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `features` column on the `Project` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `challenges` column on the `Project` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `futurePlans` column on the `Project` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "Project" DROP COLUMN "technologies",
ADD COLUMN     "technologies" TEXT[],
DROP COLUMN "features",
ADD COLUMN     "features" TEXT[],
DROP COLUMN "challenges",
ADD COLUMN     "challenges" TEXT[],
DROP COLUMN "futurePlans",
ADD COLUMN     "futurePlans" TEXT[] DEFAULT ARRAY[]::TEXT[];
