# MentorLagbe — Frontend

**Smart Tuition & Mentorship Platform**

MentorLagbe is a web-based platform that connects students with tutors. Students can browse tuition opportunities, apply for suitable tuition posts, manage applications, and upgrade their accounts. Tutors can publish tuition posts, manage applicants, and track their activities. Administrators manage users, tuition posts, and transactions.

## Live Website

- **Frontend:** Add your deployed frontend URL here.
- **Backend API:** Add your deployed backend API URL here.

## Technologies Used

- Next.js (App Router)
- React
- TypeScript
- CSS
- Better Auth
- JWT Authentication
- Stripe Checkout
- ImgBB Image Hosting
- React Hot Toast (notifications)

## Main Features

### Public Features
- Responsive landing page.
- Browse available tuition opportunities.
- Server-side tuition search.
- Filter tuition posts by subject, class, and teaching mode.
- View tuition details.
- Pricing plans and subscription options.
- Student and tutor registration.
- Email/password authentication.
- Google authentication.

### Student Dashboard
- Student dashboard overview.
- Browse and apply for tuition opportunities.
- Manage submitted applications.
- Cancel pending applications.
- Bookmark tuition posts.
- Upload and update profile photos.
- Upgrade to a Pro subscription.

### Tutor Dashboard
- Tutor dashboard overview.
- Create, edit, and manage tuition posts.
- Upload tuition images.
- Manage tuition applicants.
- Accept or reject applications.
- Track tuition activities.
- Upgrade to a Pro subscription.

### Admin Dashboard
- View platform statistics.
- Manage registered users and roles.
- Approve or reject tuition posts.
- Manage platform transactions.

### Additional Features
- Role-based dashboard navigation.
- Protected dashboard routes.
- Authentication persistence after page reload.
- Stripe payment integration.
- Payment success and failure handling.
- Toast notifications and loading states.
- Responsive user interface.

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_FRONTEND_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project

```bash
cd mentorlagbe-client
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_IMGBB_API_KEY=your_imgbb_api_key
```

Replace the example values with your actual configuration.

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build the production application |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |

## Backend Repository

The frontend communicates with the MentorLagbe Express.js backend, which handles authentication, database operations, tuition management, applications, and payment processing.

**Backend Repository:** Add your backend GitHub repository URL here.

## Project Purpose

MentorLagbe aims to make finding tuition opportunities and connecting students with tutors easier through a centralized, role-based platform.