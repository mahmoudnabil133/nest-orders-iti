# NestJS Orders & Authentication API

A NestJS REST API demonstrating user registration/authentication (JWT) and order management with MongoDB using Mongoose. The project utilizes global validation pipes with `class-validator` for strict input validation.

---

## 📂 Project Directory Structure

```text
nest-day1/
├── imgs/                          # Postman request/response screenshots
│   ├── register.png
│   ├── login.png
│   ├── createOrder.png
│   ├── getAllOrders.png
│   ├── getOrder.png
│   ├── updateOrder.png
│   └── deleteOrder.png
├── src/
│   ├── controllers/               # Route controllers
│   │   ├── auth.controller.ts
│   │   └── orders.controller.ts
│   ├── dto/                       # Data Transfer Objects & validations
│   │   ├── create-order.dto.ts
│   │   └── update-order.dto.ts
│   ├── models/                    # Mongoose schemas
│   │   ├── order.schema.ts
│   │   └── user.schema.ts
│   ├── modules/                   # NestJS feature modules
│   │   ├── auth.module.ts
│   │   └── orders.module.ts
│   ├── services/                  # Business logic services & guards
│   │   ├── auth.service.ts
│   │   ├── jwt-auth.guard.ts
│   │   ├── jwt.strategy.ts
│   │   ├── orders.service.ts
│   │   └── user.service.ts
│   ├── types/                     # TypeScript interfaces
│   │   └── order.interface.ts
│   ├── app.controller.ts
│   ├── app.module.ts
│   ├── app.service.ts
│   └── main.ts
├── .env                           # Environment configuration
├── nest-cli.json
├── package.json
└── tsconfig.json
```

---

## ⚙️ Environment Configuration

Create a `.env` file in the root directory with the following variables:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<database>?retryWrites=true&w=majority
JWT_SECRET=yourSuperSecretKeyHere
JWT_EXPIRATION=3600s
```

---

## 🚀 How to Run the Project

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Start in Development Mode:**
   ```bash
   npm run start:dev
   ```

3. **Build and Run for Production:**
   ```bash
   npm run build
   npm run start:prod
   ```

---

## 🛡️ API Endpoints & Routes

### Authentication Endpoints
Defines user operations inside [auth.controller.ts](file:///home/mnabil/Data/ITI/node/nest-day1/src/controllers/auth.controller.ts).

| Method | Endpoint | Auth Required | Description | Request Body |
|:---|:---|:---:|:---|:---|
| `POST` | `/auth/register` | ❌ No | Registers a new user | `{ email, password }` |
| `POST` | `/auth/login` | ❌ No | Logs in a user, returns JWT token | `{ email, password }` |
| `POST` | `/auth/profile` | 🔑 Yes (JWT) | Retrieves authenticated user profile | None |

### Order Management Endpoints
Defines order operations associated with a specific user inside [orders.controller.ts](file:///home/mnabil/Data/ITI/node/nest-day1/src/controllers/orders.controller.ts).

| Method | Endpoint | Auth Required | Description | Request Body |
|:---|:---|:---:|:---|:---|
| `GET` | `/users/:userId/orders` | ❌ No | Retrieves all orders for a specific user | None |
| `GET` | `/users/:userId/orders/:orderId` | ❌ No | Retrieves a single order by ID for a user | None |
| `POST` | `/users/:userId/orders` | 🔑 Yes (JWT) | Creates a new order for a user | `CreateOrderDto` |
| `PATCH` | `/users/:userId/orders/:orderId` | 🔑 Yes (JWT) | Updates an existing order details | `UpdateOrderDto` |
| `DELETE` | `/users/:userId/orders/:orderId` | 🔑 Yes (JWT) | Deletes an order | None |

---

## 📝 Data Transfer Objects (DTOs)

### 1. `CreateOrderDto`
Located in [create-order.dto.ts](file:///home/mnabil/Data/ITI/node/nest-day1/src/dto/create-order.dto.ts). Validates incoming payloads when creating new orders.

- **`item`**: Required string, non-empty.
- **`quantity`**: Required number, minimum value of `1`.
- **`price`**: Required number.

```typescript
import { IsString, IsNotEmpty, IsNumber, Min } from 'class-validator';

export class CreateOrderDto {
    @IsString()
    @IsNotEmpty()
    item: string;

    @IsNumber()
    @Min(1)
    quantity: number;

    @IsNumber()
    price: number;
}
```

### 2. `UpdateOrderDto`
Located in [update-order.dto.ts](file:///home/mnabil/Data/ITI/node/nest-day1/src/dto/update-order.dto.ts). Extends `CreateOrderDto` using `@nestjs/mapped-types` `PartialType` to make all fields optional for partial updates.

```typescript
import { PartialType } from '@nestjs/mapped-types';
import { CreateOrderDto } from './create-order.dto';

export class UpdateOrderDto extends PartialType(CreateOrderDto) { }
```

---

## 📷 Screenshots (Running Project API Execution)

Below are the request/response execution flows from the project, saved in the [imgs](file:///home/mnabil/Data/ITI/node/nest-day1/imgs) folder:

### 1. User Registration
`POST /auth/register` (Registers a new account)
![User Registration](imgs/register.png)

### 2. User Login
`POST /auth/login` (Returns access token)
![User Login](imgs/login.png)

### 3. Create Order
`POST /users/:userId/orders` (Auth guarded, creates a new order)
![Create Order](imgs/createOrder.png)

### 4. Get All Orders
`GET /users/:userId/orders` (Open read route, lists all user's orders)
![Get All Orders](imgs/getAllOrders.png)

### 5. Get Order By ID
`GET /users/:userId/orders/:orderId` (Open read route, gets a single order)
![Get Order By ID](imgs/getOrder.png)

### 6. Update Order
`PATCH /users/:userId/orders/:orderId` (Auth guarded, updates item/quantity/price)
![Update Order](imgs/updateOrder.png)

### 7. Delete Order
`DELETE /users/:userId/orders/:orderId` (Auth guarded, deletes the order)
![Delete Order](imgs/deleteOrder.png)
