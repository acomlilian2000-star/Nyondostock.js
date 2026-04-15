// 1. Variable Declarations
const storeName = "NYONDO General Hardware LTD";
const minimumStockLevel = 50;
let isStoreOpen = true;
let currentManagerName;
let closedDepartments = null;

// 2. Type Checking and Logging
console.log(`storeName is of type: ${typeof storeName}`);
console.log(`minimumStockLevel is of type: ${typeof minimumStockLevel}`);
console.log(`isStoreOpen is of type: ${typeof isStoreOpen}`);
console.log(`currentManagerName is of type: ${typeof currentManagerName}`);
console.log(`closedDepartments is of type: ${typeof closedDepartments}`);

// 3. Comments & Logic Explanation
// Using 'const' for storeName because a business name is typically static.
// Using 'const' for minimumStockLevel as it represents a fixed business rule.

/*
  REASONING FOR 'LET':
  - isStoreOpen: Changed to let because the store opens and closes (boolean toggle).
  - currentManagerName: Must be let because it is initialized without a value and
    will be assigned/updated later.
  - closedDepartments: Use let to allow for updates if departments open or close.
*/

// 4. String Manipulation 
let rawSupplierName = "  john HARDWARE  ";
let cleanSupplierName = rawSupplierName
  .trim()
  .toLowerCase()
  .split(" ")
  .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
  .join(" ");

console.log(`Supplier Name: ${cleanSupplierName}`);


if (cleanSupplierName !== "" && cleanSupplierName.length >= 2) {
    console.log("Valid supplier name");
} else {
    console.log("Invalid supplier name");
}


//5. Ugandan phone validation
let phoneNumber = "0772123456"; 
if (phoneNumber.startsWith("07") && phoneNumber.length === 10) {
    console.log("Valid Ugandan phone number");
} else if (phoneNumber.startsWith("256") && phoneNumber.length === 12) {
    console.log("Valid Ugandan phone number");
} else {
    console.log("Invalid phone number");
}
// 7.product description
let rawDescription = " iron sheets — box of 20 ";


let formattedDescription = rawDescription
    .trim()
    .toUpperCase()
    .replace("—", ":");

console.log(formattedDescription); 
// 8.Template literals
const category = 'ROOFING';
const itemId = 204;
const branchCode = 'KLA';


const stockCode = `NYD-${category}-${branchCode}-${itemId}`;

console.log(stockCode); 

// 9.Business rule implementation
let userRole = 'Sales Attendant'; 
let quantityOrdered = 30; 
let sellingPriceUgx = '45000'; 
let costPriceUgx = 38000; 


if (userRole !== 'Store Manager' && userRole !== 'Accounts/Admin') {
    console.error("Error: You do not have permission to register new stock.");
} else {
    
    if (quantityOrdered < 10) {
        console.log("Error: Minimum order quantity is 10 units.");
    }

    
    if (Number(sellingPriceUgx) <= costPriceUgx) {
        console.log("Error: Selling price must be higher than cost price.");
    }
}
// 10.combined validation check


const isQuantityValid = quantityOrdered >= 10;
const isPriceValid = Number(sellingPriceUgx) > costPriceUgx;

if (isQuantityValid && isPriceValid) {
    console.log("Stock entry valid");
} else {
    console.log("Stock entry invalid");
}
// 11. Hardware Stock Array Management

let hardwareStock = ['Iron Sheets', 'Cement Bags', 'Steel Rods', 'Paint (20L)', 'PVC Pipes'];


hardwareStock.push("Binding Wire");

hardwareStock.shift();


let hasCement = hardwareStock.includes("Cement Bags");
console.log(`Does stock include Cement Bags? ${hasCement}`);

console.log("Final Stock Array:", hardwareStock);
console.log(`Current Stock Count: ${hardwareStock.length}`);


const branchStock = ['Nails', 'Bolts'];
const allStock = hardwareStock.concat(branchStock);

console.log("Combined Inventory:", allStock);
// 12 Logic
function calculateSaleAmount(quantityInUnits, pricePerUnit) {
    if (typeof quantityInUnits !== 'number' || typeof pricePerUnit !== 'number' || 
        quantityInUnits < 0 || pricePerUnit < 0) {
        return "Invalid input";
    }
    return quantityInUnits * pricePerUnit;
}
console.log(calculateSaleAmount(10, 5)); 

// 13. Arrow function
const validateNIN = (nin) => nin.length === 14 && nin !== "";

 console.log(validateNIN("CM123456789XYZ")); 
//  14.switch statement
function getUserPermissions(role) {
    switch (role) {
        case 'Store Manager':
            return "stock_and_pricing";
        case 'Sales Attendant':
            return "sales_and_receipts";
        case 'Accounts/Admin':
            return "full_reports";
        default:
            return "unauthorized";
    }
}

console.log(getUserPermissions("Sales Attendant"));  
// 15.Objects
function createSaleRecord(itemName, quantity, buyerContact, amountPaid) {
    return {
        receiptId: Math.floor(Math.random() * (9999 - 1000 + 1)) + 1000,
        itemName: itemName,
        quantityInUnits: quantity,
        buyerContact: buyerContact,
        amountPaid: amountPaid,
        saleDate: new Date(),
        isCredit: false
    };
}


let mySale = createSaleRecord("Cement", 20, "0770000000", 600000);

mySale.branch = "Kampala Main"; 
mySale.isCredit = true;         
mySale["dueDate"] = "2026-05-01"; 

console.log(Object.keys(mySale));


// 16

let weeklyDeposits = [500000, 450000, 600000, 300000, 750000, 200000, 900000];
let total = 0;

for (let i = 0; i < weeklyDeposits.length; i++) {
    total += weeklyDeposits[i];
}
console.log(`Total: ${total}, Average: ${total / weeklyDeposits.length}`);


let records = [
    createSaleRecord("Nails", 5, "071", 5000),
    createSaleRecord("Iron", 2, "072", 80000),
    createSaleRecord("Paint", 1, "073", 25000),
    createSaleRecord("Rods", 10, "074", 100000),
    createSaleRecord("PVC", 3, "075", 15000)
];
records[0].isCredit = true;
records[2].isCredit = true;

let creditCount = 0;
for (let record of records) {
    if (record.isCredit !== true) continue; 
    creditCount++;
}
console.log(`Total credit sales: ${creditCount}`);


let inventory = [
    { name: "Hammer", qty: 10 },
    { name: "Saw", qty: 0 },
    { name: "Drill", qty: 5 }
];

for (let item of inventory) {
    if (item.qty === 0) {
        console.log(`Alert: ${item.name} is out of stock`);
        break; 
    }
}

// 17
const procurementRecords = [
    { id: 1, supplierName: "Kone Steel", itemName: "Steel Rods", quantityInUnits: 100, costInUgx: 5000000, deliveryDate: new Date('2026-01-10') },
    { id: 2, supplierName: "Hima Cement", itemName: "Cement Bags", quantityInUnits: 40, costInUgx: 1200000, deliveryDate: new Date('2026-01-12') },
    { id: 3, supplierName: "Kone Steel", itemName: "Binding Wire", quantityInUnits: 60, costInUgx: 300000, deliveryDate: new Date('2026-01-15') },
    { id: 4, supplierName: "Plascon", itemName: "White Paint", quantityInUnits: 20, costInUgx: 800000, deliveryDate: new Date('2026-01-18') },
    { id: 5, supplierName: "Roofings LTD", itemName: "Iron Sheets", quantityInUnits: 150, costInUgx: 7500000, deliveryDate: new Date('2026-01-20') },
    { id: 6, supplierName: "Hima Cement", itemName: "Lime", quantityInUnits: 10, costInUgx: 150000, deliveryDate: new Date('2026-01-22') }
];
const updatedRecords = procurementRecords.map(record => ({
    ...record,
    costPerUnit: record.costInUgx / record.quantityInUnits
}));

console.log("Updated Records with Cost Per Unit:", updatedRecords);


// 18 .Filter

const bulkOrders = procurementRecords.filter(record => record.quantityInUnits >= 50);

console.log("Bulk Orders:", bulkOrders);
console.log(`Number of bulk orders: ${bulkOrders.length}`);


// 19.Reduce
const totalQuantity = procurementRecords.reduce((sum, record) => sum + record.quantityInUnits, 0);
const totalCost = procurementRecords.reduce((sum, record) => sum + record.costInUgx, 0);

console.log(`Total Quantity Procured: ${totalQuantity} units`);
console.log(`Total Cost of Procurement: UGX ${totalCost}`);

// 20 (a) sets

function getUniqueSuppliers(records) {
    const supplierSet = new Set(records.map(r => r.supplierName));
    return Array.from(supplierSet); 
}
console.log("Unique Suppliers:", getUniqueSuppliers(procurementRecords));


const authorizedRoles = new Set(['Store Manager', 'Accounts/Admin']);

function canRegisterStock(role) {
    return authorizedRoles.has(role);
}
console.log(`Can Sales Attendant register stock? ${canRegisterStock('Sales Attendant')}`);


// 20 (b) maps
const nyondoPriceList = new Map([
    ['Steel Rods', 55000],
    ['Cement Bags', 32000],
    ['Iron Sheets', 52000],
    ['Paint', 45000],
    ['PVC Pipes', 12000]
]);


function calculateSaleTotal(itemName, quantityInUnits) {
    if (!nyondoPriceList.has(itemName)) {
        return "Item not found";
    }
    const price = nyondoPriceList.get(itemName);
    return price * quantityInUnits;
}


nyondoPriceList.forEach((price, item) => {
    console.log(`${item}: UGX ${price} per unit`);
});


const prices = Array.from(nyondoPriceList.values());
const highestPrice = prices.reduce((max, current) => current > max ? current : max, 0);

console.log(`The highest unit price in stock is: UGX ${highestPrice}`);