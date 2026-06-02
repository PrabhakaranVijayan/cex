/*
  Warnings:

  - You are about to drop the column `stock_id` on the `Markets` table. All the data in the column will be lost.
  - You are about to drop the column `symbol` on the `Markets` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[currency]` on the table `Markets` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `currency` to the `Markets` table without a default value. This is not possible if the table is not empty.
  - Added the required column `stock_symbol` to the `Markets` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Markets" DROP CONSTRAINT "Markets_stock_id_fkey";

-- DropIndex
DROP INDEX "Markets_symbol_key";

-- AlterTable
ALTER TABLE "Markets" DROP COLUMN "stock_id",
DROP COLUMN "symbol",
ADD COLUMN     "currency" TEXT NOT NULL,
ADD COLUMN     "stock_symbol" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Markets_currency_key" ON "Markets"("currency");

-- AddForeignKey
ALTER TABLE "Markets" ADD CONSTRAINT "Markets_stock_symbol_fkey" FOREIGN KEY ("stock_symbol") REFERENCES "Stocks"("symbol") ON DELETE RESTRICT ON UPDATE CASCADE;
