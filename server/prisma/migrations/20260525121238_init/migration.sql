/*
  Warnings:

  - You are about to drop the `DEPOSITS` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `MARKETS` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `ORDERS` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `TRADES` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `USERS` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `WALLETS` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `WITHDRAWALS` table. If the table is not empty, all the data it contains will be lost.

*/
-- CreateEnum
CREATE TYPE "Side" AS ENUM ('BUY', 'SELL');

-- CreateEnum
CREATE TYPE "Type" AS ENUM ('MARKET', 'LIMIT');

-- CreateEnum
CREATE TYPE "status" AS ENUM ('OPEN', 'FILLED', 'PARTIAL', 'CANCELLED');

-- DropForeignKey
ALTER TABLE "DEPOSITS" DROP CONSTRAINT "DEPOSITS_userid_fkey";

-- DropForeignKey
ALTER TABLE "ORDERS" DROP CONSTRAINT "ORDERS_market_id_fkey";

-- DropForeignKey
ALTER TABLE "ORDERS" DROP CONSTRAINT "ORDERS_user_id_fkey";

-- DropForeignKey
ALTER TABLE "TRADES" DROP CONSTRAINT "TRADES_market_id_fkey";

-- DropForeignKey
ALTER TABLE "WALLETS" DROP CONSTRAINT "WALLETS_user_id_fkey";

-- DropForeignKey
ALTER TABLE "WITHDRAWALS" DROP CONSTRAINT "WITHDRAWALS_userid_fkey";

-- DropTable
DROP TABLE "DEPOSITS";

-- DropTable
DROP TABLE "MARKETS";

-- DropTable
DROP TABLE "ORDERS";

-- DropTable
DROP TABLE "TRADES";

-- DropTable
DROP TABLE "USERS";

-- DropTable
DROP TABLE "WALLETS";

-- DropTable
DROP TABLE "WITHDRAWALS";

-- CreateTable
CREATE TABLE "Users" (
    "id" TEXT NOT NULL,
    "username" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Stocks" (
    "id" TEXT NOT NULL,
    "symbol" TEXT NOT NULL,
    "company_name" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Stocks_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Markets" (
    "id" TEXT NOT NULL,
    "stock_id" TEXT NOT NULL,
    "symbol" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Markets_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Accounts" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "balance" DECIMAL(65,30) NOT NULL DEFAULT 0,
    "locked_balance" DECIMAL(65,30) NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Accounts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Orders" (
    "id" TEXT NOT NULL,
    "userid" TEXT NOT NULL,
    "marketid" TEXT NOT NULL,
    "side" "Side" NOT NULL,
    "order_type" "Type" NOT NULL,
    "price" DECIMAL(65,30) NOT NULL,
    "quantity" INTEGER NOT NULL,
    "filled_qty" INTEGER NOT NULL,
    "status" "status" NOT NULL DEFAULT 'OPEN',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Orders_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Trades" (
    "id" TEXT NOT NULL,
    "market_id" TEXT NOT NULL,
    "buy_order_id" TEXT NOT NULL,
    "sell_order_id" TEXT NOT NULL,
    "price" DECIMAL(65,30) NOT NULL,
    "quantity" INTEGER NOT NULL,
    "executed_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Trades_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Stocks_symbol_key" ON "Stocks"("symbol");

-- CreateIndex
CREATE UNIQUE INDEX "Markets_symbol_key" ON "Markets"("symbol");

-- CreateIndex
CREATE UNIQUE INDEX "Accounts_user_id_key" ON "Accounts"("user_id");

-- AddForeignKey
ALTER TABLE "Markets" ADD CONSTRAINT "Markets_stock_id_fkey" FOREIGN KEY ("stock_id") REFERENCES "Stocks"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Accounts" ADD CONSTRAINT "Accounts_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "Users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Orders" ADD CONSTRAINT "Orders_userid_fkey" FOREIGN KEY ("userid") REFERENCES "Users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Orders" ADD CONSTRAINT "Orders_marketid_fkey" FOREIGN KEY ("marketid") REFERENCES "Markets"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Trades" ADD CONSTRAINT "Trades_market_id_fkey" FOREIGN KEY ("market_id") REFERENCES "Markets"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Trades" ADD CONSTRAINT "Trades_buy_order_id_fkey" FOREIGN KEY ("buy_order_id") REFERENCES "Orders"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Trades" ADD CONSTRAINT "Trades_sell_order_id_fkey" FOREIGN KEY ("sell_order_id") REFERENCES "Orders"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
