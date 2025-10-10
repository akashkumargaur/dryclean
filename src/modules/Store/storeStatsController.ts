import { Request, Response } from "express";
import prisma from "../../lib/prisma";

export const getStoreStats = async (req: Request, res: Response) => {
    try {
        const storeId = Number(req.params.id);
        if (isNaN(storeId)) {
            return res.status(400).json({ ok: false, message: "Invalid store ID" });
        }

        // Total orders
        const totalOrders = await prisma.order.count({ where: { storeId } });

        // ✅ Total revenue from payments (filtered by storeId)
        const totalPaymentsAgg = await prisma.payment.aggregate({
            where: { order: { storeId } },
            _sum: { amount: true },
        });

        const paidPaymentsAgg = await prisma.payment.aggregate({
            where: { order: { storeId }, status: "paid" },
            _sum: { amount: true },
        });

        const pendingPaymentsAgg = await prisma.payment.aggregate({
            where: { order: { storeId }, status: "pending" },
            _sum: { amount: true },
        });

        const orderSales = Number(totalPaymentsAgg._sum.amount ?? 0);
        const paidAmount = Number(paidPaymentsAgg._sum.amount ?? 0);
        const pendingAmount = Number(pendingPaymentsAgg._sum.amount ?? 0);

        // New customers in last 30 days
        const newCustomers = await prisma.customer.count({
            where: {
                storeId,
                createdAt: { gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) },
            },
        });

        // Monthly revenue
        const monthlyRevenueRaw = await prisma.order.findMany({
            where: { storeId },
            select: { createdAt: true, totalAmount: true },
        });

        const monthlyMap: Record<string, number> = {};
        monthlyRevenueRaw.forEach((o) => {
            const month = o.createdAt.toLocaleString("default", { month: "short" });
            monthlyMap[month] = (monthlyMap[month] ?? 0) + Number(o.totalAmount);
        });
        const monthlyRevenue = Object.entries(monthlyMap).map(([month, total]) => ({
            month,
            total,
        }));

        // Weekly orders
        const weeklyOrdersRaw = await prisma.order.findMany({
            where: { storeId },
            select: { createdAt: true },
        });

        const weekMap: Record<string, number> = {};
        weeklyOrdersRaw.forEach((o) => {
            const day = o.createdAt.toLocaleString("en-US", { weekday: "short" });
            weekMap[day] = (weekMap[day] ?? 0) + 1;
        });

        const weeklyOrders = Object.entries(weekMap).map(([day, count]) => ({
            day,
            count,
        }));

        const totalCustomers = await prisma.customer.count({ where: { storeId } });

        // Customer details
        const allCustomers = await prisma.customer.findMany({
            where: { storeId },
            include: { orders: true },
        });

        const activeCustomers = allCustomers.filter((c) =>
            c.orders.some(
                (o) =>
                    new Date(o.createdAt) >
                    new Date(Date.now() - 6 * 30 * 24 * 60 * 60 * 1000)
            )
        ).length;

        const inactiveCustomers = allCustomers.length - activeCustomers;

        // Due Customers
        const dueCustomers = await prisma.payment.count({
            where: { status: "pending", order: { storeId } },
        });

        // Subscription frequency
        const subscriptions: {
            oneTime: number;
            twoTimes: number;
            moreThanThree: number;
        } = {
            oneTime: 0,
            twoTimes: 0,
            moreThanThree: 0,
        };

        allCustomers.forEach((c) => {
            const orderCount = c.orders.length;
            if (orderCount === 1) subscriptions.oneTime += 1;
            else if (orderCount === 2) subscriptions.twoTimes += 1;
            else if (orderCount >= 3) subscriptions.moreThanThree += 1;
        });

        // ✅ Final response
        res.json({
            ok: true,
            data: {
                totalOrders,
                orderSales,
                paidAmount,
                pendingAmount,
                totalCustomers,
                newCustomers,
                monthlyRevenue,
                weeklyOrders,
                activeCustomers,
                inactiveCustomers,
                dueCustomers,
                subscriptions,
            },
        });
    } catch (err) {
        console.error("Error fetching store stats:", err);
        res
            .status(500)
            .json({ ok: false, message: "Failed to fetch store stats" });
    }
};
