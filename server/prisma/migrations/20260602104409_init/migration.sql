/*
  Warnings:

  - You are about to drop the column `marketid` on the `Orders` table. All the data in the column will be lost.
  - You are about to drop the column `market_id` on the `Trades` table. All the data in the column will be lost.
  - You are about to drop the `Markets` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `stockid` to the `Orders` table without a default value. This is not possible if the table is not empty.
  - Added the required column `stock_id` to the `Trades` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Markets" DROP CONSTRAINT "Markets_stock_symbol_fkey";

-- DropForeignKey
ALTER TABLE "Orders" DROP CONSTRAINT "Orders_marketid_fkey";

-- DropForeignKey
ALTER TABLE "Trades" DROP CONSTRAINT "Trades_market_id_fkey";

-- AlterTable
ALTER TABLE "Orders" DROP COLUMN "marketid",
ADD COLUMN     "stockid" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Trades" DROP COLUMN "market_id",
ADD COLUMN     "stock_id" TEXT NOT NULL;

-- DropTable
DROP TABLE "Markets";

-- CreateTable
CREATE TABLE "holdings" (
    "id" TEXT NOT NULL,
    "stock_id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "quantity" DECIMAL(65,30) NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "holdings_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Orders" ADD CONSTRAINT "Orders_stockid_fkey" FOREIGN KEY ("stockid") REFERENCES "Stocks"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Trades" ADD CONSTRAINT "Trades_stock_id_fkey" FOREIGN KEY ("stock_id") REFERENCES "Stocks"("symbol") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "holdings" ADD CONSTRAINT "holdings_stock_id_fkey" FOREIGN KEY ("stock_id") REFERENCES "Stocks"("symbol") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "holdings" ADD CONSTRAINT "holdings_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "Users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
