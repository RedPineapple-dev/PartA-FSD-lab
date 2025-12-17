class Stack{
    constructor(){
        this.items = [];
    }

    push(ele){
        this.items.push(ele);
    }

    pop(){
        if(this.items.length == 0){
            console.log("Stack is empty");
            return;
        }
        return this.items.pop();
    }

    top(){
        return this.items[this.items.length - 1];
    }

    display(){
        console.log("Stack: " + this.items);
    }
}
module.exports = Stack;