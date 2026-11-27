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

const orderTotals = orders.map((order) => ({
    ...order,
    total: order.items.reduce(
        (total, item) => total + item.price * item.quantity,
        0,
    ),
}));
const completedOrders = orderTotals.filter(
    (order) => order.status === "completed",
);
const customerTotals = completedOrders.reduce<Record<string, number>>(
    (totals, order) => {
        totals[order.customer] = (totals[order.customer] ?? 0) + order.total;
        return totals;
    },
    {},
);
const topSpender = Object.entries(customerTotals).reduce((highest, current) =>
    current[1] > highest[1] ? current : highest,
);
const completedRevenue = completedOrders.reduce(
    (total, order) => total + order.total,
    0,
);
const purchasedProducts = [
    ...new Set(
        completedOrders.flatMap((order) =>
            order.items.map((item) => item.product),
        ),
    ),
];

console.log("Orders with totals:", orderTotals);
console.log("Completed orders:", completedOrders);
console.log("Customer who spent the most:", topSpender);
console.log("Revenue from completed orders:", completedRevenue);
console.log("Purchased products:", purchasedProducts);