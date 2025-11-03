# 📬 Multi-Channel Customer Outreach (Unified Inbox)

A modern **Next.js 15** application that provides a unified dashboard for managing customer communication across **SMS**, **WhatsApp**, and **Email** — powered by **Twilio**, **Prisma**, and **Shadcn UI**.

---

## 🚀 Tech Stack

- **Frontend:** React + Next.js 15 + TypeScript  
- **Styling:** Tailwind CSS + Shadcn UI  
- **Backend:** Next.js API Routes  
- **Database:** Prisma ORM  
- **Authentication:** Custom email/password system  
- **Communication APIs:** Twilio (SMS & WhatsApp)  
- **Charts:** Recharts  
- **UI Components:** Shadcn UI + Lucide Icons  

---

## 🌟 Features

### 🔐 Authentication
- User **Sign up** and **Sign in** pages with email/password.
- Persistent **auth session** using cookies.
- Redirects and protected routes handled via middleware.

### 🧭 Dashboard
- Displays:
  - Total Active Threads  
  - Pending Messages  
  - Total Contacts  
  - Messages Sent Today
- Real-time user overview and analytics summary.

### 💬 Inbox
- View all customer conversations across channels.
- Tabs for:
  - **Pending**
  - **Active**
  - **Closed**
- Each conversation includes message type indicators (SMS, WhatsApp, Email).

### 👥 Contacts
- Add, view, and manage contacts.
- OTP-based phone number verification using:
  - **Twilio SMS Verify**
  - **Twilio WhatsApp API**
- Verification states:
  - 🟡 Pending  
  - ✅ Verified  

### 📊 Analytics
- Track customer engagement.
- Graphs showing weekly message activity.
- Metrics include:
  - Total messages
  - Active threads
  - Average response time
  - Customer satisfaction rate

### ⚙️ Settings
- Manage account information (display name, email).
- View connected channels (Twilio SMS & WhatsApp integration).
- Email configuration placeholder for future updates.

---

## 📸 Screenshots

### Dashboard

![Dashboard Overview](./public/screenshots/dashboard.png)
<img width="1908" height="939" alt="Dashboard" src="https://github.com/user-attachments/assets/2cd1a430-6d91-4dff-a946-46fa281f7882" />

### Inbox
![Unified Inbox](./public/screenshots/inbox.png)
<img width="1919" height="889" alt="inbox" src="https://github.com/user-attachments/assets/ef2241ff-0566-44cc-abd2-44aef9b146b3" />

### Contacts
![Contacts Management](./public/screenshots/contacts.png)
<img width="1914" height="917" alt="contact" src="https://github.com/user-attachments/assets/cfb1c350-e45a-49ae-8b41-5c1149e6b8cf" />

### Add Contact & Verify Number
![Phone Number Verification](./public/screenshots/verify-contact.png)
<img width="1919" height="925" alt="sms-and-whatspp-add-api-modal" src="https://github.com/user-attachments/assets/06534ac9-9ab0-471a-b168-0e6a38659d3f" />

### Analytics
![Analytics Dashboard](./public/screenshots/analytics.png)
<img width="1913" height="917" alt="analytics" src="https://github.com/user-attachments/assets/0c39a023-53a8-45fe-b121-ba2296c83e43" />

### Settings
![Settings Page](./public/screenshots/settings.png)
<img width="1901" height="921" alt="user-settings" src="https://github.com/user-attachments/assets/e9fcc1a2-05e3-44f5-bd01-d09b96b2f15e" />

---


## 🛠️ Installation

1. Clone the repository
    git clone https://github.com/Suryawanshiram/-multi-channel-customer-outreach.git
    cd multi-channel-customer-outreach
   
3. Install dependencies

4. Setup environment variables
    DATABASE_URL=your_postgres_or_mysql_url
    TWILIO_ACCOUNT_SID=your_account_sid
    TWILIO_AUTH_TOKEN=your_auth_token
    TWILIO_VERIFY_SERVICE_SID=your_verify_service_sid
    NEXT_PUBLIC_TWILIO_WHATSAPP_FROM=whatsapp:+141552056548 

5. Run Prisma migrations

6. Start the development server

# Project Structure

multi-channel-customer-outreach/
├── app/
│   ├── dashboard/
│   ├── inbox/
│   ├── contacts/
│   ├── analytics/
│   ├── settings/
│   └── api/
├── prisma/
│   └── schema.prisma
├── public/
│   └── screenshots/
├── components/
│   └── ui/
├── lib/
│   └── utils.ts
├── styles/
│   └── globals.css
├── .env
├── package.json
├── README.md
└── tsconfig.json


# Future Enhancements

📩 Add email integration (SMTP or SendGrid)

🤖 Chatbot automation for initial responses

📊 Real-time Twilio webhook analytics

🌍 Multi-language support

🧑‍💼 Team member roles & permissions
