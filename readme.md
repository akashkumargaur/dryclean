# Laundryly-Hub Backend

This is the backend for the Laundryly-Hub application, a comprehensive solution for managing a laundry business.

## Getting Started

These instructions will get you a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

- [Node.js](https://nodejs.org/en/)
- [PostgreSQL](https://www.postgresql.org/)

### Installation

1. Clone the repo
   ```sh
   git clone https://your-repo-url.com
   ```
2. Install NPM packages
   ```sh
   npm install
   ```

### Environment Variables

Create a `.env` file in the root directory and add the following environment variables:

```
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE"
JWT_SECRET="your-secret-key"
```

## Running the application

To run the application in development mode:

```sh
npm run dev
```

To build the application for production:

```sh
npm run build
```

To run the application in production:

```sh
npm start
```

## API Documentation

The API is documented below. All protected routes require a `Bearer` token in the `Authorization` header.

### Authentication

- **POST /api/auth/login**
  - Description: Authenticate a user and get a JWT.
  - Body: `{ "email": "user@example.com", "password": "password" }`

### Users (Admin only)

- **GET /api/users**: Get all users.
- **GET /api/users/:id**: Get a user by ID.
- **POST /api/users**: Create a new user.
- **PUT /api/users/:id**: Update a user.
- **DELETE /api/users/:id**: Delete a user.

### Customers

- **GET /api/customers**: Get all customers.
- **GET /api/customers/:id**: Get a customer by ID.
- **POST /api/customers**: Create a new customer.
- **PUT /api/customers/:id**: Update a customer.
- **DELETE /api/customers/:id**: Delete a customer.

### Orders

- **GET /api/orders**: Get all orders.
- **GET /api/orders/:id**: Get an order by ID.
- **POST /api/orders**: Create a new order.
- **PUT /api/orders/:id**: Update an order's status.
- **DELETE /api/orders/:id**: Cancel an order.

### Services

- **GET /api/services**: Get all services.
- **GET /api/services/:id**: Get a service by ID.
- **POST /api/services**: Create a new service.
- **PUT /api/services/:id**: Update a service.
- **DELETE /api/services/:id**: Delete a service.

### Garment Types

- **GET /api/services/garment-types**: Get all garment types.
- **GET /api/services/garment-types/:id**: Get a garment type by ID.
- **POST /api/services/garment-types**: Create a new garment type.
- **PUT /api/services/garment-types/:id**: Update a garment type.
- **DELETE /api/services/garment-types/:id**: Delete a garment type.

### Accounts (Admin only)

#### Payments
- **GET /api/accounts/payments**: Get all payments.
- **GET /api/accounts/payments/:id**: Get a payment by ID.
- **POST /api/accounts/payments**: Create a new payment.
- **PUT /api/accounts/payments/:id**: Update a payment.
- **DELETE /api/accounts/payments/:id**: Delete a payment.

#### Expenses
- **GET /api/accounts/expenses**: Get all expenses.
- **GET /api/accounts/expenses/:id**: Get an expense by ID.
- **POST /api/accounts/expenses**: Create a new expense.
- **PUT /api/accounts/expenses/:id**: Update an expense.
- **DELETE /api/accounts/expenses/:id**: Delete an expense.

### Admin (Admin only)

- **GET /api/admin/activity-logs**: Get a list of all user activities.
- **GET /api/admin/coupons**: Get all coupons.
- **POST /api/admin/coupons**: Create a new coupon.
- **PUT /api/admin/coupons/:id**: Update an existing coupon.
- **DELETE /api/admin/coupons/:id**: Deactivate a coupon.
- **GET /api/admin/business-summary**: Get a summary of business metrics.

### Search

- **GET /api/search/customers**: Search for customers based on name, phone, or email.
- **GET /api/search/orders**: Search for orders based on customer, status, date range, or order ID.
- **GET /api/search/invoices**: Search for invoices (payments) based on status, date range, or payment method.
- **GET /api/search/expenses**: Search for expenses within a given date range.