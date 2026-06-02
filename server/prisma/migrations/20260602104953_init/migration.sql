-- DropForeignKey
ALTER TABLE "Orders" DROP CONSTRAINT "Orders_stockid_fkey";

-- AddForeignKey
ALTER TABLE "Orders" ADD CONSTRAINT "Orders_stockid_fkey" FOREIGN KEY ("stockid") REFERENCES "Stocks"("symbol") ON DELETE RESTRICT ON UPDATE CASCADE;
