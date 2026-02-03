# React-Ant-Design-NodeJS-Express-PostgreSQL
<img src="ui1.png" width="900">
<img src="ui2.png" width="900">
<img src="ui3.png" width="900">
<img src="ui4.png" width="900">
<img src="ui5.png" width="900">
<img src="ui6.png" width="900">
<img src="ui7.png" width="900">
<img src="ui8.png" width="900">

# Hetahira Hair Salon - Hướng dẫn Setup Project

```
hetahira-salon/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.js
│   ├── src/
│   │   ├── config/
│   │   │   ├── database.js
│   │   │   └── jwt.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── bookingController.js
│   │   │   ├── serviceController.js
│   │   │   └── stylistController.js
│   │   ├── middlewares/
│   │   │   ├── auth.js
│   │   │   ├── errorHandler.js
│   │   │   └── validator.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── bookingRoutes.js
│   │   │   ├── serviceRoutes.js
│   │   │   └── stylistRoutes.js
│   │   ├── utils/
│   │   │   └── helpers.js
│   │   └── index.js
│   ├── .env.example
│   ├── .gitignore
│   └── package.json
│
├── frontend/
│   ├── public/
│   │   ├── favicon.ico
│   │   ├── index.html
│   │   ├── logo192.png
│   │   ├── logo512.png
│   │   ├── manifest.json
│   │   └── robots.txt
│   ├── src/
│   │   ├── components/
│   │   │   ├── Booking/
│   │   │   │   ├── BookingForm.jsx
│   │   │   │   └── BookingList.jsx
│   │   │   ├── Layout/
│   │   │   │   ├── Footer.jsx
│   │   │   │   ├── Header.jsx
│   │   │   │   └── MainLayout.jsx
│   │   │   ├── Service/
│   │   │   │   ├── ServiceCard.jsx
│   │   │   │   └── ServiceList.jsx
│   │   │   └── Stylist/
│   │   │       ├── StylistCard.jsx
│   │   │       └── StylistList.jsx
│   │   ├── pages/
│   │   │   ├── Admin/
│   │   │   │   ├── AdminDashboard.jsx
│   │   │   │   ├── BookingManagement.jsx
│   │   │   │   ├── ServiceManagement.jsx
│   │   │   │   └── StylistManagement.jsx
│   │   │   ├── Auth/
│   │   │   │   ├── LoginPage.jsx
│   │   │   │   └── RegisterPage.jsx
│   │   │   ├── Booking/
│   │   │   │   └── BookingPage.jsx
│   │   │   ├── Home/
│   │   │   │   └── HomePage.jsx
│   │   │   └── Profile/
│   │   │       └── ProfilePage.jsx
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   ├── authService.js
│   │   │   ├── bookingService.js
│   │   │   ├── serviceService.js
│   │   │   └── stylistService.js
│   │   ├── styles/
│   │   │   └── custom.css
│   │   ├── utils/
│   │   │   └── helpers.js
│   │   ├── App.css
│   │   ├── App.js
│   │   ├── App.test.js
│   │   ├── index.css
│   │   ├── index.js
│   │   ├── logo.svg
│   │   ├── reportWebVitals.js
│   │   └── setupTests.js
│   ├── .gitignore
│   └── package.json
│
└── README.md
```

## Bước 1: Cài đặt PostgreSQL

### 1.1. Download và cài PostgreSQL
- Truy cập: https://www.postgresql.org/download/windows/
- Tải PostgreSQL 14 trở lên
- Chạy file installer
- Ghi nhớ password cho user `postgres`  mật khẩu trên laptop cá nhân của mình là postgre
- Port mặc định: `5432`

### 1.2. Stack Builder xuất hiện sau khi cài
- Chọn: `PostgreSQL 18 (x64) on port 5432`
- Click `Next`
- Mở `Add-ons, tools and utilities`
- Tick `pgAgent (64 bit) for PostgreSQL 18`
- Click `Next`
- Nhập password postgres
- Click `Next` để cài đặt
- Click `Finish`

### 1.3. Tạo Database
- Mở `pgAdmin 4` từ Start Menu
- Click `Servers` → `PostgreSQL 18`
- Nhập password postgres
- Right-click `Databases` → `Create` → `Database...`
- Name: `hetahira_db`
- Click `Save`

## Bước 2: Setup Backend

### 2.1. Mở project trong VS Code
```
hetahira-salon/
```

### 2.2. Cài đặt dependencies
```powershell
cd backend
npm install
```

### 2.3. Tạo file .env
Tạo file `.env` trong thư mục `backend/`:

```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/hetahira_db"
JWT_SECRET="hetahira-secret-key-2024"
PORT=5000
NODE_ENV=development
```

### 2.4. Cấu trúc sau khi npm install

```
backend/
├── node_modules/
├── prisma/
├── src/
├── .env
├── .env.example
├── .gitignore
├── package-lock.json
└── package.json
```

### 2.5. Generate Prisma Client
```powershell
npx prisma generate
```

Sau lệnh này, thư mục mới được tạo:

```
backend/
├── node_modules/
│   └── .prisma/
│       └── client/
├── prisma/
├── src/
├── .env
└── package.json
```

### 2.6. Tạo tables trong database
```powershell
npx prisma migrate dev --name init
```

Sau lệnh này:

```
backend/
├── node_modules/
├── prisma/
│   ├── migrations/
│   │   ├── 20241203_init/
│   │   │   └── migration.sql
│   │   └── migration_lock.toml
│   ├── schema.prisma
│   └── seed.js
├── src/
├── .env
└── package.json
```

### 2.7. Seed dữ liệu mẫu
```powershell
npm run seed
```

Lệnh này tạo:
- 2 users: `admin@hetahira.vn`, `customer@test.com`
- 6 services
- 4 stylists
- Stylist schedules
- Settings

### 2.8. Chạy backend server
```powershell
npm run dev
```

Backend chạy tại: `http://localhost:5000`

## Bước 3: Setup Frontend

### 3.1. Mở terminal mới trong VS Code
Ctrl + Shift + `

### 3.2. Cài đặt dependencies
```powershell
cd frontend
npm install
```

### 3.3. Cấu trúc sau khi npm install

```
frontend/
├── node_modules/
├── public/
├── src/
├── .gitignore
├── package-lock.json
├── package.json
└── README.md
```

### 3.4. Chạy frontend
```powershell
npm start
```

Frontend tự động mở tại: `http://localhost:3000`

## Bước 4: Trải nghiệm Web

### 4.1. Mở trình duyệt
```
http://localhost:3000
```

### 4.2. Đăng nhập với tài khoản mẫu

**Admin:**
```
Email: admin@hetahira.vn
Password: admin123
```

**Customer:**
```
Email: customer@test.com
Password: customer123
```

## Cấu trúc Project hoàn chỉnh

```
hetahira-salon/
├── backend/
│   ├── node_modules/
│   │   └── .prisma/
│   │       └── client/
│   ├── prisma/
│   │   ├── migrations/
│   │   │   ├── 20241203_init/
│   │   │   │   └── migration.sql
│   │   │   └── migration_lock.toml
│   │   ├── schema.prisma
│   │   └── seed.js
│   ├── src/
│   │   ├── config/
│   │   │   ├── database.js
│   │   │   └── jwt.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── bookingController.js
│   │   │   ├── serviceController.js
│   │   │   └── stylistController.js
│   │   ├── middlewares/
│   │   │   ├── auth.js
│   │   │   ├── errorHandler.js
│   │   │   └── validator.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── bookingRoutes.js
│   │   │   ├── serviceRoutes.js
│   │   │   └── stylistRoutes.js
│   │   ├── utils/
│   │   │   └── helpers.js
│   │   └── index.js
│   ├── .env
│   ├── .env.example
│   ├── .gitignore
│   ├── package-lock.json
│   └── package.json
│
├── frontend/
│   ├── node_modules/
│   ├── public/
│   │   ├── favicon.ico
│   │   ├── index.html
│   │   ├── logo192.png
│   │   ├── logo512.png
│   │   ├── manifest.json
│   │   └── robots.txt
│   ├── src/
│   │   ├── components/
│   │   │   ├── Booking/
│   │   │   │   ├── BookingForm.jsx
│   │   │   │   └── BookingList.jsx
│   │   │   ├── Layout/
│   │   │   │   ├── Footer.jsx
│   │   │   │   ├── Header.jsx
│   │   │   │   └── MainLayout.jsx
│   │   │   ├── Service/
│   │   │   │   ├── ServiceCard.jsx
│   │   │   │   └── ServiceList.jsx
│   │   │   └── Stylist/
│   │   │       ├── StylistCard.jsx
│   │   │       └── StylistList.jsx
│   │   ├── pages/
│   │   │   ├── Admin/
│   │   │   │   ├── AdminDashboard.jsx
│   │   │   │   ├── BookingManagement.jsx
│   │   │   │   ├── ServiceManagement.jsx
│   │   │   │   └── StylistManagement.jsx
│   │   │   ├── Auth/
│   │   │   │   ├── LoginPage.jsx
│   │   │   │   └── RegisterPage.jsx
│   │   │   ├── Booking/
│   │   │   │   └── BookingPage.jsx
│   │   │   ├── Home/
│   │   │   │   └── HomePage.jsx
│   │   │   └── Profile/
│   │   │       └── ProfilePage.jsx
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   ├── authService.js
│   │   │   ├── bookingService.js
│   │   │   ├── serviceService.js
│   │   │   └── stylistService.js
│   │   ├── styles/
│   │   │   └── custom.css
│   │   ├── utils/
│   │   │   └── helpers.js
│   │   ├── App.css
│   │   ├── App.js
│   │   ├── App.test.js
│   │   ├── index.css
│   │   ├── index.js
│   │   ├── logo.svg
│   │   ├── reportWebVitals.js
│   │   └── setupTests.js
│   ├── .gitignore
│   ├── package-lock.json
│   ├── package.json
│   └── README.md
│
└── README.md
```

## Tóm tắt lệnh chạy

### Terminal 1 - Backend
```powershell
cd backend
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run seed
npm run dev
```

### Terminal 2 - Frontend
```powershell
cd frontend
npm install
npm start
```

### Truy cập
```
Frontend: http://localhost:3000
Backend API: http://localhost:5000/api
```
