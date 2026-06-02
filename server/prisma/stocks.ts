import Router from 'express'
import prisma from '../src/db/dblib.js'
import { ulid } from "ulid"

const router= Router()

const stockslist = [
    { sym: 'AAPL', company: 'Apple Inc.' },
    { sym: 'MSFT', company: 'Microsoft Corporation' },
    { sym: 'NVDA', company: 'NVIDIA Corporation' },
    { sym: 'AMZN', company: 'Amazon.com Inc.' },
    { sym: 'TSLA', company: 'Tesla Inc.' },
    { sym: 'GOOGL', company: 'Alphabet Inc.' },
    { sym: 'META', company: 'Meta Platforms Inc.' },
    { sym: 'JPM',  company: 'JPMorgan Chase & Co.' },
    { sym: 'V',    company: 'Visa Inc.' },
    { sym: 'NFLX', company: 'Netflix Inc.' },
]


async function stocks(){
  for(const stock of stockslist){
    await prisma.stocks.upsert({
        where:{
          symbol:stock.sym
        },
        update:{symbol:stock.sym,company_name:stock.company},
        create:{
          id:ulid(),
          symbol:stock.sym,
          company_name:stock.company
        }
    })
  }
  
}

stocks().then(async()=>{
  await prisma.$disconnect()
  console.log("added")
})
.catch(async(e)=>{
  await prisma.$disconnect()
  process.exit(1)})