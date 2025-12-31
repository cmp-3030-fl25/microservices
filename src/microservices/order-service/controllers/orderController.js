const axios = require("axios");
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const PRODUCT_SERVICE = process.env.PRODUCT_SERVICE_URL;

// GET /orders
exports.getAllOrders = async (req, res) => {
    try {
        const orders = await prisma.order.findMany({
            include: { items: true }
        });
        res.json(orders);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// GET /orders/:id
exports.getOrderById = async (req, res) => {
    try {
        const order = await prisma.order.findUnique({
            where: { id: Number(req.params.id) },
            include: { items: true }
        });
        if (!order) return res.status(404).json({ error: "Order not found" });
        res.json(order);
    } catch (err) {
        res.status(400).json({ error: "Invalid order ID" });
    }
};

// POST /orders
exports.createOrder = async (req, res) => {
    try {
        const { userId, items } = req.body;

        if (!Array.isArray(items) || items.length === 0)
            return res.status(400).json({ error: "Items required" });

        let total = 0;
        const validatedItems = [];

        for (const item of items) {
            // Validate product from Product Service
            const response = await axios.get(`${PRODUCT_SERVICE}/${item.productId}`);
            const product = response.data;

            validatedItems.push({
                productId: item.productId,
                quantity: item.quantity,
                price: product.price
            });

            total += product.price * item.quantity;
        }

        const order = await prisma.order.create({
            data: {
                userId,
                total,
                items: {
                    create: validatedItems
                }
            },
            include: { items: true }
        });

        res.status(201).json(order);

    } catch (err) {
        if (err.response?.status === 404) {
            return res.status(400).json({ error: "One or more products not found" });
        }
        res.status(500).json({ error: err.message });
    }
};

// DELETE /orders/:id
exports.deleteOrder = async (req, res) => {
    try {
        await prisma.order.delete({
            where: { id: Number(req.params.id) }
        });
        res.json({ message: "Order deleted" });
    } catch (err) {
        res.status(400).json({ error: "Invalid ID or order not found" });
    }
};
