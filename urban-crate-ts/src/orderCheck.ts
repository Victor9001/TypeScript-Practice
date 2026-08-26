type OrderStatus = 
  | { kind: "pending"}
  | { kind: "packed"; packedAt: Date }
  | { kind: "shipped"; carrier: string; trackerNo: string; shippedAt: Date }
  | { kind: "delivered"; deliveredAt: Date; }
  | { kind: "cancelled"; reason: string };

  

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

}

const checkOrder = new Repository<id: string>();