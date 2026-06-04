/*
  Warnings:

  - You are about to drop the column `stockid` on the `Orders` table. All the data in the column will be lost.
  - Added the required column `stocksymbol` to the `Orders` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Orders" DROP CONSTRAINT "Orders_stockid_fkey";

-- AlterTable
ALTER TABLE "Orders" DROP COLUMN "stockid",
ADD COLUMN     "stocksymbol" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "Orders" ADD CONSTRAINT "Orders_stocksymbol_fkey" FOREIGN KEY ("stocksymbol") REFERENCES "Stocks"("symbol") ON DELETE RESTRICT ON UPDATE CASCADE;
