interface userbalance {
    account_bal:number,
    locked:number
}



const getuserbal=function(userbal:userbalance):number {
    let userslocked= userbal.locked
    return userslocked
}



export default getuserbal;