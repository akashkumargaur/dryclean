import express from 'express';
import { json } from 'body-parser';
import authRoutes from '../modules/Auth/auth.routes';
import userRoutes from '../modules/Users/users.routes';
import customerRoutes from '../modules/Customers/customers.routes';
import orderRoutes from '../modules/Orders/orders.routes';
import serviceRoutes from '../modules/Services/services.routes';
import accountRoutes from '../modules/Accounts/accounts.routes';
import adminRoutes from '../modules/Admin/admin.routes';
import searchRoutes from '../modules/Search/search.routes';
import permissionRoutes from "../modules/Permission/permission.routes"
import storeRoutes from "../modules/Store/store.routes"
const cors = require('cors');
const app = express();
app.use(json());



app.use(cors({ origin: "*" }));



import { protect, admin } from './middleware/auth.middleware';

app.use('/api/auth', authRoutes);
app.use('/api/store', protect, storeRoutes)
app.use('/api/users', protect, userRoutes);
app.use('/api/customers', protect, customerRoutes);
app.use('/api/orders', protect, orderRoutes);
app.use('/api/services', protect, serviceRoutes);
app.use('/api/accounts', protect, accountRoutes);
app.use('/api/admin', protect, admin, adminRoutes);
app.use('/api/search', protect, searchRoutes);
app.use('/api/permission', protect, permissionRoutes)

export default app;