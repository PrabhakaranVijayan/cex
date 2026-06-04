
interface Orderform {
    userid:string,
    symbol:string,
    side:string,
    order_type:string,
    price:number,
    quantity:number,
    createdat: Date
}




class OrderBook {
    buyorders:Orderform[]=[]
    sellorders:Orderform[]=[]
}

class MatchingEngine {
    books= new Map<string, OrderBook>();
    

    addorder(orderform:Orderform){
        let book = this.books.get(orderform.symbol)
        if(!book){
            book= new OrderBook();
            this.books.set(orderform.symbol,book)
        }
        if(orderform.side==="BUY"){
            book.buyorders.push(orderform)
        }else{
            book.sellorders.push(orderform)
        }

    }
    getbooks(){
        console.log("from matching engine")
        console.log(this.books)
    }
}



export const matchingengine= new MatchingEngine()



