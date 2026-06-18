import { symbol } from "zod";
import { tr } from "zod/locales";


interface Orderform {
    userid:string,
    symbol:string,
    side:string,
    order_type:string,
    price:number,
    quantity:number,
    filled_qty:number,
    createdat: Date
}
interface tradeform {
    symbols:string,
    buyerid:string,
    sellerid:string,
    qty:number,
    price:number,
    createdat:string

}
interface matchingtrade {
    minstock:number,
    stocksprice:number
}




class OrderBook {
    buyorders:Orderform[]=[]
    sellorders:Orderform[]=[]
}

class MatchingEngine {
    books= new Map<string, OrderBook>();
     results: tradeform[]=[]

    addorder(orderform:Orderform){
        let book = this.books.get(orderform.symbol)
        if(!book){
            book= new OrderBook();
            this.books.set(orderform.symbol,book)
        }
        if(orderform.side==="BUY"){
            book.buyorders.push(orderform)
             book.buyorders.sort((a,b)=>{
            if(a.price !==b.price){
                return b.price-a.price

            }
            return a.createdat.getTime()-b.createdat.getTime()
        })
        }else{
            book.sellorders.push(orderform)
            book.sellorders.sort((a,b)=>{
                if(a.price !==b.price){
                    return a.price-b.price

                }
                return a.createdat.getTime()-b.createdat.getTime()
                
            })
        }
        console.log(this.books)
        return this.matching(orderform.symbol,book)
        
    

    }
    private matching(symbol:string,book:OrderBook){
        
        let i=0
        let j=0
        while(book.buyorders.length>i && book.sellorders.length>j){
            if(book.buyorders[i]!.price>=book.sellorders[j]!.price){
                let minqty= Math.min(book.buyorders[i]!.quantity,book.sellorders[j]!.quantity)
                book.buyorders[i]!.filled_qty+=minqty
                book.sellorders[j]!.filled_qty-= minqty
                this.results.push({
                    symbols:symbol,
                    buyerid:book.buyorders[i]!.userid,
                    sellerid:book.sellorders[j]!.userid,
                    qty:minqty,
                    price:minqty*book.buyorders[i]!.price,
                    createdat:new Date().toISOString()

                })
                i++;
                j++;

            }
            else{
                j++;
            }




    }

    return this.results;
    
   
}

}




export const matchingengine= new MatchingEngine()

// function matching(){
//     let results: tradeform[]=[]
//  let orderlist= matchingengine.books
//   for (const order of orderlist.values()){
//     let i=0,j=0;
//     let sellingorders=order.sellorders
//     let buyingorders=order.buyorders
//        while(j<sellingorders.length && i<buyingorders.length){
//           if(!buyingorders[i]?.price || !sellingorders[j]?.price){
//             return;
//           }
        
//          if((buyingorders[i]!.price)>=(sellingorders[j]!.price)){
//             let tradingqty: number= Math.min(buyingorders[i]!.quantity,sellingorders[j]!.quantity)
//             buyingorders[i]!.filled_qty=tradingqty
//             sellingorders[j]!.quantity-=tradingqty
            
            
//             results.push({
//                 symbol:buyingorders[i]!.symbol,
//                 buyerid:buyingorders[i]!.userid,
//                 sellerid:sellingorders[j]!.userid,
//                 qty:tradingqty,
//                 price:tradingqty*buyingorders[i]!.price,
//                 createdat:new Date().toString()

//             })
//             i++;
//             j++;

//          }
//          else{
//             j++;
//          }

//        }

//   }
//   return results;
// }

// let trades=matching()


// export default trades


