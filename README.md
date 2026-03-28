# IIZE (イイゼ) - The Value-Driven SNS

IIZE is a next-generation social networking platform built on the principles of value exchange and positive reinforcement. Users can share thoughts (up to 216 characters), engage with others, and participate in a unique "IIZE Coin" economy.

## 🚀 Features

- **216-Character Limit**: Concise, impactful social interactions.
- **IIZE Coin Economy**: A non-convertible virtual currency system for tipping, rewards, and community governance.
- **Value Index**: Visualizing the "value" of the network through real-time data.
- **Media Support**: High-performance image compression and HLS video streaming.
- **Communities**: Join or create focused groups centered around specific topics.
- **Modern UI**: A sleek, dark-themed experience built with Tailwind CSS and Framer Motion.

## 🛠 Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Database**: [PostgreSQL](https://www.postgresql.org/) with [Prisma ORM](https://www.prisma.io/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Charts**: [Recharts](https://recharts.org/)

## 🏁 Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database

### Installation

1. **Clone the repository**:
   ```bash
   git clone <your-repo-url>
   cd iize-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Environment Setup**:
   Create a `.env` file in the root directory and add your database connection string:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/iize"
   ```

4. **Initialize Database**:
   ```bash
   npx prisma db push
   npx prisma generate
   ```

5. **Run Development Server**:
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📜 License

This project is licensed under the MIT License.
