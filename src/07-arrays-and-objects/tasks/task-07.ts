/**
 * An online store has customer orders.
 * Tasks:
 * 1. Get only completed orders.
 * 2. Calculate the total value of each order.
 * 3. Find the customer who spent the most.
 * 4. Calculate the total revenue from completed orders.
 * 5. Find all products that have been purchased.
 */
const orders = [
    {
        id: 101,
        customer: "Andi",
        status: "completed",
        items: [
            { product: "Keyboard", price: 350000, quantity: 1 },
            { product: "Mouse", price: 150000, quantity: 2 },
        ],
    },
    {
        id: 102,
        customer: "Budi",
        status: "cancelled",
        items: [
            { product: "Monitor", price: 2500000, quantity: 1 },
        ],
    },
    {
        id: 103,
        customer: "Citra",
        status: "completed",
        items: [
            { product: "Monitor", price: 2500000, quantity: 2 },
            { product: "Keyboard", price: 350000, quantity: 1 },
        ],
    },
];

const completedOrders = orders.filter((order) => order.status === "completed");
const ordersWithTotals = completedOrders.map((order) => ({
    ...order,
    total: order.items.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    ),
}));
const highestSpendingCustomer = ordersWithTotals.reduce((highest, order) =>
    order.total > highest.total ? order : highest
);
const completedOrderRevenue = ordersWithTotals.reduce(
    (total, order) => total + order.total,
    0
);
const purchasedProducts = [
    ...new Set(ordersWithTotals.flatMap((order) => order.items.map((item) => item.product))),
];

console.log("Completed orders:", completedOrders);
console.log("Completed orders with totals:", ordersWithTotals);
console.log("Customer who spent the most:", highestSpendingCustomer.customer);
console.log("Revenue from completed orders:", completedOrderRevenue);
console.log("Purchased products:", purchasedProducts);