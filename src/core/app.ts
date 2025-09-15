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
const cors = require('cors');
const app = express();
app.use(json());



app.use(cors({ origin: "*" }));



import { protect, admin } from './middleware/auth.middleware';

app.use('/api/auth', authRoutes);
app.use('/api/users', protect, admin, userRoutes);
app.use('/api/customers', protect, customerRoutes);
app.use('/api/orders', protect, orderRoutes);
app.use('/api/services', protect, serviceRoutes);
app.use('/api/accounts', protect, admin, accountRoutes);
app.use('/api/admin', protect, admin, adminRoutes);
app.use('/api/search', protect, searchRoutes);

export default app;