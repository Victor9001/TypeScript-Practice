type orderState = 
| { kind:"pending" }
| { kind: "packed"; packedAt: Date}
| { kind: "shipped"; carrier:string; shippedAt:string; trackerNo:string}
| { kind: "delivered"; deliveredAt:Date}
| { kind: "cancelled"; reason:string}

interface order{
    id: string,
    customerName: string,
    status: orderState
}

class Productive<T extends { id: string }> {

    private items: T[];

    constructor(items: T[]){
         this.items = items
    }

    getAll(): T[]{
       return this.items;
    }

    add(item: T){
       return this.items.push(item);
    }

}

const subOrder = new Productive <order>([
    {
        id: "01",
        customerName: "victor",
        status: { kind:"pending"}
    },

    {
        id: "02",
        customerName: "victor",
        status: { kind: "packed", packedAt: new Date()}
    },

    {
       id: "03",
        customerName: "victor",
        status: { kind: "shipped", carrier: "GIGI", shippedAt: "AKURE CAR PARK", trackerNo: "w426r6"} 
    },

    {
        id: "04",
        customerName: "victor",
        status: { kind: "delivered", deliveredAt: new Date() }
    },

    {
        id: "05",
        customerName: "victor",
        status: { kind: "cancelled", reason: " "}
    }
])

for(const Order of subOrder.getAll()){
    switch (Order.status.kind) {
        case "pending":
            console.log("Order is pending...");
            break;
        case "packed":
            console.log("Order is packed at", Order.status.packedAt);
            break;
        case "shipped":
            console.log("Order shipped", Order.status.carrier,Order.status.shippedAt,Order.status.trackerNo);
            break;
        case "delivered":
            console.log("Order delivered", Order.status.deliveredAt);
            break;
        case "cancelled":
            console.log("Order cancelled", Order.status.reason);
            break;
    }
}