/*
  Warnings:

  - Made the column `assetCode` on table `equipment` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE `equipment` MODIFY `assetCode` VARCHAR(20) NOT NULL;
