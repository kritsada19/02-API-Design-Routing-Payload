/*
  Warnings:

  - A unique constraint covering the columns `[assetCode]` on the table `Equipment` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE `equipment` ADD COLUMN `assetCode` VARCHAR(20) NULL;

-- CreateIndex
CREATE UNIQUE INDEX `Equipment_assetCode_key` ON `Equipment`(`assetCode`);
