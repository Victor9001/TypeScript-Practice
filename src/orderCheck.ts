type OrderStatus = 
  | { kind: "pending"}
  | { kind: "packed"; packedAt: Date }
  | { kind: "shipped"; carrier: string; trackerNo: string; shippedAt: Date }
  | { kind: "delivered"; deliveredAt: Date; }
  | { kind: "cancelled"; reason: string }


  
interface Order {
    id: string;
    customerName: string;
    status: OrderStatus; 
}


class Repository<T extends { id: string }> {

  private items: T[];

  constructor(items: T[]){
     this.items = items;
  }

  getAll(): T[] {
    return this.items;
  }

  add(item: T){
    this.items.push(item);
 } 
 
 update(updatedItems: T): void{
     const index = this.items.findIndex((item) => item.id === updatedItems.id);
     if (index === -1) return;
     this.items[index] = updatedItems;
 }

  findById(id: string): T  | undefined {
    return this.items.find((items) => items.id === id)
  }

}




const checkRepo = new Repository<Order>([
    {
        id: "01",
         customerName: "victor",
         status: { kind: "pending",},
    },

   /* {
        id: "02",
         customerName: "victor",
         status: { kind: "packed", packedAt: new Date() }
    },

    {
        id: "03",
         customerName: "victor",
         status:   { kind: "shipped", carrier: "GIGI", trackerNo: "1243", shippedAt: new Date() }
    },

    {
        id: "04",
         customerName: "victor",
         status: { kind: "delivered", deliveredAt: new Date() }
    },

    {
        id: "05",
         customerName: "victor",
         status: { kind: "cancelled", reason: "None." }
    },  
    */
        
]); 






 for (const order of checkRepo.getAll()) { 

switch (order.status.kind) {
  case "pending":
    console.log("Order is pending.");
    break;
  case "packed":
    console.log("Packed at", order.status.packedAt);
    break;
 case "shipped":
    console.log("Shipped via", order.status.carrier, "-", order.status.trackerNo);
    break;
  case "delivered":
    console.log("Delivered at", order.status.deliveredAt);
    break;
  case "cancelled":
    console.log("Cancelled:", order.status.reason);
    break;
}
}

function advanceStatus(order: Order): Order {
    switch(order.status.kind){
        case "pending":
            return{...order, status: {kind:  "packed", packedAt: new Date() }};
        case "packed":
            return{...order, status: { kind: "shipped", carrier: "GIGI", trackerNo: "1243", shippedAt: new Date() }};
        case "shipped":
            return{...order, status: { kind: "delivered", deliveredAt: new Date() }};
        case "delivered":
            return order;
        default:
            return order;

    }
}



function reverseStatus(order: Order): Order {
  switch (order.status.kind) {
    case "packed":
      return{...order, status:{ kind: "pending" }};
      break;
    case "shipped":
      return{...order, status:{ kind: "packed", packedAt: new Date() }};
      break;
    case "delivered":
      return{...order, status:{ kind: "shipped", carrier: "GIGI", trackerNo: "1243", shippedAt: new Date() }};
      break;
    case "pending":
      return order;
    default:
      return order;
  }
}





 const orderList = document.getElementById("order-list");

  orderList?.addEventListener("click", (event) => {
    const target = event.target as HTMLElement;

    if(!target.classList.contains("btn-1")){
      }else if(!target.classList.contains("btn-2")){
      }else{
        return;
      }

    const id = target.dataset.id;
    if(!id) return;

    const order = checkRepo.findById(id);
    if(!order) return;
    const Updated = advanceStatus(order);
    checkRepo.update(Updated);
    renderOrder(Updated);

    const id1 = target.dataset.id1;
    if(!id1) return;

    const order1 = checkRepo.findById(id1);
    if(!order1) return;
    const Updated1 = reverseStatus(order1);
    checkRepo.update(Updated1),
    renderOrder(Updated1);

   
  }); 




function renderOrder(order: Order){

  const holder = document.getElementById(order.id);
  if(!holder) return;

const statusEl = holder.querySelector(".status");
if(!statusEl) return;

statusEl.textContent = order.status.kind;

}

  for (const order of checkRepo.getAll()){
    renderOrder(order);
  }



  