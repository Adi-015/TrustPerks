# TrustPerks
This web app helps cafes reward repeat customers with automated, rule-based discounts. It tracks visits, assigns loyalty tiers (New–Gold), and applies fair discounts at checkout. Features include QR check-ins, simulated WhatsApp/SMS updates, POS-style checkout, and a business dashboard—eliminating manual guesswork for transparent loyalty.
A modern loyalty-based discount system for small businesses like cafes that automatically rewards repeat customers based on visit frequency. This app removes the awkwardness of manual discounts by applying fair, transparent rules for everyone.

🚀 Features
📊 Dashboard
View total customers, orders, and discounts
Loyalty tier overview (Bronze, Silver, Gold)
👥 Customer Management
Add, edit, and track customers
View visits, tier, and discount eligibility
Search and filter customers
💳 POS / Checkout System
Select customer and enter bill amount
Automatic discount calculation
Displays final price and savings
Fast, minimal UI for real-time use
🎯 Loyalty System
0–9 visits → 0% discount
10–19 visits → 5%
20–49 visits → 10%
50+ visits → 15%
📱 QR Code Integration (Simulated)
Unique QR for each customer
Scan to instantly fetch customer details
💬 WhatsApp/SMS Simulation
Send loyalty updates to customers
Pre-built message previews
🌙 Modern UI
Responsive design (tablet-friendly)
Clean dashboard layout
Dark mode support
Smooth animations
🛠️ Tech Stack
Frontend: React (Hooks)
Styling: Tailwind CSS
Animations (optional): Framer Motion
📂 Project Structure
src/
│── components/
│   ├── Card.jsx
│   ├── Table.jsx
│   ├── Badge.jsx
│   └── QRCode.jsx
│
│── pages/
│   ├── Dashboard.jsx
│   ├── Customers.jsx
│   └── Checkout.jsx
│
│── utils/
│   └── loyalty.js
│
│── App.jsx
│── main.jsx
⚙️ Installation
# Clone the repo
git clone https://github.com/your-username/loyalty-discount-system.git

# Navigate into the project
cd loyalty-discount-system

# Install dependencies
npm install

# Run the development server
npm run dev
🧠 How It Works
Each customer has a visit count
The system automatically assigns a discount based on visits
During checkout:
Customer is selected (or scanned via QR)
Discount is applied instantly
Final bill is calculated
After checkout, visits increase automatically
🎯 Problem Solved

Small businesses often struggle to give discounts to loyal customers without appearing unfair to others. This system solves that by:

Making discounts rule-based and transparent
Rewarding loyal customers consistently
Removing manual decision-making pressure
🔮 Future Improvements
Backend integration (Node.js + database)
Real QR scanning support
WhatsApp API integration
Multi-store support
Analytics & insights dashboard
