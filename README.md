# 🗺️ Tellippalai Tourist Trip Planner

A web-based Tourist Trip Planner designed to help tourists explore and plan one-day trips within a **25 km radius of Tellippalai, Jaffna, Sri Lanka**.

The system provides a centralized platform to discover tourist destinations, view destination information, explore locations using Google Maps, receive route suggestions, and estimate travel budgets.

## 📌 Project Overview

The Tellippalai Tourist Trip Planner aims to make local tourism easier and more convenient by providing organized tourist information in one platform.

Unlike general travel websites, this application focuses on nearby tourist destinations and provides structured information such as destination descriptions, travel distances, route suggestions, visiting information, and estimated trip budgets.

The system includes two main interfaces:

- **Tourist Interface:** Allows tourists to explore destinations and plan one-day trips.
- **Admin Panel:** Allows administrators to manage tourist destinations and related information.

## ✨ Main Features

### 👤 Tourist Module
- User Registration
- User Login and Authentication
- View Tourist Destinations
- Search Destinations
- Filter Destinations by Category
- View Detailed Destination Information
- View Destination Images and Descriptions
- View Location on Google Maps
- Select Multiple Destinations
- Plan One-Day Trips
- View Route Suggestions
- Calculate Estimated Travel Distance
- Estimate Trip Budget
- Save Trip Plans
- View User Dashboard

### 👨‍💼 Admin Module
- Admin Login
- Admin Dashboard
- Add New Tourist Destinations
- Update Destination Information
- Delete Destinations
- Manage Destination Categories
- Upload Destination Images
- Manage Location Details
- View System Reports

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Webpage Structure |
| CSS3 | Styling and Design |
| Bootstrap 5 | Responsive UI |
| JavaScript | Frontend Functionality |
| Node.js | Backend Development |
| Express.js | REST API Development |
| MySQL | Database Management |
| Google Maps API | Maps and Location Integration |
| Multer | Image Upload Handling |
| JWT | Authentication |

## 📂 Project Structure

```text
tellippalai-tourist-trip-planner/
│
├── admin/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── authController.js
│   ├── destinationController.js
│   ├── tripController.js
│   └── reportController.js
│
├── database/
│   └── database.sql
│
├── middleware/
│   └── authMiddleware.js
│
├── models/
│   ├── userModel.js
│   ├── destinationModel.js
│   └── tripModel.js
│
├── public/
│   ├── index.html
│   ├── destinations.html
│   ├── details.html
│   ├── map.html
│   ├── login.html
│   ├── register.html
│   ├── dashboard.html
│   ├── admin-login.html
│   ├── admin-dashboard.html
│   ├── css/
│   ├── js/
│   └── images/
│
├── routes/
│   ├── authRoutes.js
│   ├── destinationRoutes.js
│   ├── tripRoutes.js
│   └── reportRoutes.js
│
├── server.js
├── package.json
└── .env
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Ahamedhather/tellippalai-tourist-trip-planner.git
```

### 2. Open the Project

```bash
cd tellippalai-tourist-trip-planner
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure MySQL Database

1. Install and open XAMPP.
2. Start Apache and MySQL.
3. Open phpMyAdmin.
4. Create a database named `tourist_trip_planner`.
5. Import the SQL file from the `database/` folder.

### 5. Configure Environment Variables

Create a `.env` file in the project root.

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=tourist_trip_planner
JWT_SECRET=your_secret_key
GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```

Configure the database connection and Google Maps API key according to your environment.

### 6. Run the Application

```bash
npm start
```

Or use Nodemon during development:

```bash
npx nodemon server.js
```

### 7. Open the Application

```text
http://localhost:5000
```

## 🗺️ Google Maps Integration

The application uses Google Maps API to support location-based trip planning.

Main purposes:

- Display tourist destination locations.
- Show geographical locations on an interactive map.
- Support route visualization.
- Assist tourists in understanding distances between destinations.

A valid Google Maps API key with the required APIs enabled is needed.

## 📍 Project Location

**Main Starting Point:** Tellippalai, Jaffna, Sri Lanka

**Coverage Area:** Tourist destinations within a 25 km radius of Tellippalai.

## 🖥️ Screenshots

Add your project screenshots here.

```text
screenshots/
├── homepage.png
├── destinations.png
├── destination-details.png
├── trip-planner.png
├── login.png
├── user-dashboard.png
└── admin-dashboard.png
```

## 🎯 Project Objectives

- To provide centralized tourist destination information.
- To help tourists discover nearby attractions.
- To support efficient one-day trip planning.
- To provide route suggestions using map integration.
- To estimate travel distances and trip budgets.
- To provide administrators with an easy-to-use destination management system.
- To promote tourism in the Tellippalai and Jaffna region.

## 🚀 Future Enhancements

- Advanced route optimization.
- Weather information integration.
- Tourist reviews and ratings.
- Favourite destination management.
- Multi-day trip planning.
- Improved travel cost estimation.
- Mobile application integration.

## 👨‍💻 Developer

**Ahamed Hather**

GitHub: https://github.com/Ahamedhather

## 📄 License

This project is developed for educational and academic purposes.

---

⭐ If you find this project useful, consider giving it a star on GitHub!

**Tellippalai Tourist Trip Planner – Discover, Explore and Plan Your Journey!** 🗺️
