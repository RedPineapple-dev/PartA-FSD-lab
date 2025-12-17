class Queue{
    constructor(){
        this.items = [];
    }

    enqueue(ele){
        this.items.push(ele);
    }

    dequeue(){
        if(this.items.length == 0){
            console.log("Queue is empty");
            return;
        }
        return this.items.shift();
    }

    top() {
        return this.items[0];
    }

    display(){
        console.log("Queue: " + this.items);
    }
}
module.exports = Queue;