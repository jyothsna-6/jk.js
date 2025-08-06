class account{
    constructor(id,name,amount){
        this.acc_id=101
        this.acc_name="jk";
        this.acc_bal=15000;
    }
}
let a1=new account(101,"jk",15000)
let a2=new account(102,"sk",20000)
console.log(a1) //account { acc_id: 101, acc_name: 'jk', acc_bal: 15000 }
console.log(a2) //account { acc_id: 102, acc_name: 'sk', acc_bal: 20000 }


class account{
    constructor(id,name,amount){
        this.acc_id=201
        this.acc_name="jyothsna";
        this.acc_bal=20000;
    }
}
let x1=new (201,"jyothsna",20000)
let x2=new (102,"js",30000)
console.log(x1) //account {acc_id: 201, acc_name: 'jyothsna',acc_bal: 20000}
console.log(x2) //account{acc_id: 202, acc_name: 'js',acc_bal: 30000}