-- CreateTable
CREATE TABLE "MARKETS" (
    "id" TEXT NOT NULL,
    "symbol" TEXT NOT NULL,
    "base_asset" TEXT NOT NULL,
    "quote_asset" TEXT NOT NULL,
    "tick_size" DECIMAL(65,30) NOT NULL,
    "lot_size" DECIMAL(65,30) NOT NULL,
    "min_qty" DECIMAL(65,30) NOT NULL,
    "max_qty" DECIMAL(65,30) NOT NULL,
    "market_fee" DECIMAL(65,30) NOT NULL,
    "taker_fee" DECIMAL(65,30) NOT NULL,
    "price_precision" INTEGER NOT NULL,
    "qty_precision" INTEGER NOT NULL,

    CONSTRAINT "MARKETS_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ORDERS" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "market_id" TEXT NOT NULL,
    "client_orderid" TEXT NOT NULL,
    "side" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "price" DECIMAL(65,30) NOT NULL,
    "stop_price" DECIMAL(65,30) NOT NULL,
    "quantity" DECIMAL(65,30) NOT NULL,
    "fill_qty" DECIMAL(65,30) NOT NULL,
    "remaining_qty" DECIMAL(65,30) NOT NULL,
    "fee_charged" DECIMAL(65,30) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "expires_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ORDERS_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TRADES" (
    "id" TEXT NOT NULL,
    "price" DECIMAL(65,30) NOT NULL,
    "qty" DECIMAL(65,30) NOT NULL,
    "market_id" TEXT NOT NULL,

    CONSTRAINT "TRADES_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DEPOSITS" (
    "id" TEXT NOT NULL,
    "userid" TEXT NOT NULL,
    "asset" TEXT NOT NULL,
    "amount" DECIMAL(65,30) NOT NULL,
    "fee" DECIMAL(65,30) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL,
    "confirmed_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DEPOSITS_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "WITHDRAWALS" (
    "id" TEXT NOT NULL,
    "userid" TEXT NOT NULL,
    "asset" TEXT NOT NULL,
    "amount" DECIMAL(65,30) NOT NULL,
    "fee" DECIMAL(65,30) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL,
    "confirmed_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "WITHDRAWALS_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "ORDERS" ADD CONSTRAINT "ORDERS_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "USERS"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ORDERS" ADD CONSTRAINT "ORDERS_market_id_fkey" FOREIGN KEY ("market_id") REFERENCES "MARKETS"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TRADES" ADD CONSTRAINT "TRADES_market_id_fkey" FOREIGN KEY ("market_id") REFERENCES "MARKETS"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DEPOSITS" ADD CONSTRAINT "DEPOSITS_userid_fkey" FOREIGN KEY ("userid") REFERENCES "USERS"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "WITHDRAWALS" ADD CONSTRAINT "WITHDRAWALS_userid_fkey" FOREIGN KEY ("userid") REFERENCES "USERS"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
