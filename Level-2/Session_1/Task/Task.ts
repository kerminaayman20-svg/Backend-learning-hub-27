// Part 1
type ItemID=number|string;
type ItemCategory="electronics"|"books"|"personal";
enum ItemStatus{
    Lost="Lost"
    ,Found="Found"
    ,Returned="Returned"
}
let m:number =5; // Type Annotations
let n=5; // Type inference

// Part 2
interface LostItem{
    id:ItemID,
    name:string,
    category:ItemCategory,
    status:ItemStatus,
    description?:string,
    readonly reportedAt: string
}

let lostItem1:LostItem={
    id:123,
    name:"DB",
    category:"books",
    status:ItemStatus.Lost,
    description:"Ay kalam",
    reportedAt:"Ay kalam bardo",
}
let lostItem2:LostItem={
    id:1234,
    name:"charger",
    category:"electronics",
    status:ItemStatus.Found,
    description:"Ay kalam",
    reportedAt:"Ay kalam bardo",
}

// Part 3
function reportItem(id:ItemID,name:string,category:ItemCategory,status: ItemStatus = ItemStatus.Lost): LostItem{
    return {
        id:id,
        name:name,
        category:category,
        status:status,
        reportedAt: new Date().toISOString() // 3reft el fn dii mn AI

    }
    
}

function findItem(items: LostItem[],id:ItemID):LostItem|undefined{
    for(let i=0;i<items.length;i++){
        if(items[i].id===id)
            return items[i];
    }
    return undefined;
}

// Part 4
// Part 4
let reportedItems: LostItem[] = [lostItem1, lostItem2];
const itemLocation: [string, number] = ["CS Building", 101];
console.log("Item location:", itemLocation[0], "Room:", itemLocation[1]);

// Part 5
function checkId(id:ItemID){
    if(typeof id ==="string")
        return "Id is string";
    else 
        return "Id is number";
}

// Part 6
function wrapInResponse<T>(data: T): { success: boolean; data: T } {
  return {
    success: true,
    data: data,
  };
}
const singleItemResponse = wrapInResponse<LostItem>(lostItem1);
const allItemsResponse = wrapInResponse<LostItem[]>(reportedItems);

// Part 7
const itemUpdate: Partial<LostItem> = {
  status: ItemStatus.Found,
};

function updateItem(item: LostItem,updates: Partial<LostItem>): LostItem {
  return {
    ...item,
    ...updates,
    reportedAt: item.reportedAt, 
  };
}

const updatedLostItem1 = updateItem(lostItem1, itemUpdate);

// Part 8
class RescueTeam {
  readonly teamName: string;
  private items: LostItem[] = [];

  constructor(teamName: string) {
    this.teamName = teamName;
  }

  addItem(item: LostItem): void {
    this.items.push(item);
  }

  displayItems(): void {
  for (let i = 0; i < this.items.length; i++) {
    console.log(
      this.items[i].id,
      this.items[i].name,
      this.items[i].category,
      this.items[i].status
    );
  }
}
}