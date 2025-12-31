import { prisma } from "../prismaClient.js";
import { eventBus } from "../eventBus.js";

// When inventory confirms stock
eventBus.subscribe("stock.reserved", async ({ orderId }) => {
  await prisma.order.update({
    where: { id: orderId },
    data: { status: "CONFIRMED" },
  });
  console.log(`Order ${orderId} confirmed`);
});

// When inventory fails to reserve stock
eventBus.subscribe("stock.failed", async ({ orderId, reason }) => {
  await prisma.order.update({
    where: { id: orderId },
    data: { status: "CANCELLED" },
  });
  console.log(`Order ${orderId} cancelled: ${reason}`);
});
