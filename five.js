class account{
    open_account(){
        console.log("account opened successfully")
    }
    deposit_amount(){
        console.log("amount deposited successfully")
    }
    withdrawl(){
        console.log("insuffient bal")
    }
    get_bal(){
        console.log("server busy")
    }
    close_acc(){
        console.log("bal is:-ve.pls deposit more!")
    }
}
let a1=new account();
let a2=new account();
a1.open_account()
a1.deposit_amount()
a1.withdrawl()
a1.get_bal()
a1.close_acc()