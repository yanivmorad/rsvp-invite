# 🎉 RSVP Invite - Smart Event Invitation System

> _Elevate Your Event Experience with Intelligent RSVP Management, Calendar Integration, and Real-Time Guest Tracking_

---

## 📌 Project Overview

**RSVP Invite** is a modern, full-stack web application designed to streamline event management through smart invitation handling. Whether you're planning a milestone celebration, wedding, or special gathering, this system provides an elegant, user-friendly platform for:

- **Managing RSVPs** with guest details and party size tracking
- **Calendar Integration** to let guests instantly save your event to their calendars
- **Navigation Support** with Waze integration for seamless venue directions
- **Admin Dashboard** with real-time data management and Excel export capabilities

Built with cutting-edge technologies, the system combines a beautiful, responsive UI with a robust backend infrastructure powered by Next.js and Supabase.

---

## ✨ Key Features

| Feature                      | Description                                                             |
| ---------------------------- | ----------------------------------------------------------------------- |
| 🎯 **Smart RSVP Management** | Capture guest names, contact info, and party size in an intuitive form  |
| 📅 **Calendar Integration**  | One-click integration with Google Calendar—event details auto-populate  |
| 🗺️ **Navigation with Waze**  | Direct integration with Waze for real-time directions to your venue     |
| 🔐 **Protected Dashboard**   | Secure admin panel with token-based authentication                      |
| 📊 **Excel Export**          | Download RSVP data as formatted Excel spreadsheets for easy sharing     |
| ✏️ **Edit & Delete**         | Manage guest entries with inline editing and deletion controls          |
| 🎨 **Responsive Design**     | Beautiful, mobile-optimized UI with smooth animations                   |
| 🎊 **Festive Animations**    | Confetti effects and engaging interactions for a celebratory experience |
| 🌐 **Bilingual Support**     | Full Hebrew and English support with RTL/LTR handling                   |

---

## 🛠️ Tech Stack

### Frontend

- **Framework:** [Next.js](https://nextjs.org/) 16.1.1
- **UI Library:** [React](https://react.dev/) 19.2.3
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) 4
- **Animations:** [Framer Motion](https://www.framer.com/motion/), [react-confetti](https://www.npmjs.com/package/react-confetti)
- **Icons:** [Lucide React](https://lucide.dev/), [React Icons](https://react-icons.github.io/react-icons/), [FontAwesome](https://fontawesome.com/)

### Backend

- **Runtime:** Node.js (Next.js API Routes)
- **Database:** [Supabase](https://supabase.com/) (PostgreSQL)
- **Client Library:** [@supabase/supabase-js](https://www.npmjs.com/package/@supabase/supabase-js)

### Utilities

- **Data Export:** [XLSX](https://www.npmjs.com/package/xlsx) (Excel file generation)
- **Linting:** ESLint 9
- **PostCSS:** PostCSS 4

---

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** or **yarn** package manager
- A **Supabase** account with a PostgreSQL database

### Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/yourusername/rsvp-invite.git
   cd rsvp-invite
   ```

2. **Install dependencies:**

   ```bash
   npm install
   # or
   yarn install
   ```

3. **Create a `.env.local` file** in the project root with the following variables:

   ```env
   # Supabase Configuration
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
   SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here

   # Dashboard Authentication Token
   DASHBOARD_TOKEN=your_secure_token_here
   DASHBOARD_PROTECT=1
   ```

4. **Set up the Supabase database table:**

   ```sql
   CREATE TABLE rsvp (
     id BIGSERIAL PRIMARY KEY,
     name VARCHAR(255) NOT NULL,
     phone VARCHAR(20),
     guests INTEGER NOT NULL DEFAULT 1,
     created_at TIMESTAMP DEFAULT NOW()
   );
   ```

5. **Start the development server:**

   ```bash
   npm run dev
   # or
   yarn dev
   ```

   The application will be available at `http://localhost:3000`

### Building for Production

```bash
npm run build
npm start
```

---

## ⚙️ Configuration Guide

The entire application configuration is centralized in **one essential file**: [`src/app/config.ts`](src/app/config.ts)

This file exports the `INVITATION_CONFIG` object, which controls every customizable aspect of your event. Here's what you can configure:

### Event Details

```typescript
export const INVITATION_CONFIG = {
  // Event Display Title
  eventTitle: "בְּסִּימָן טוֹב בֵּן בָּא לָנוּ\nבְּיָמָיו יָבוֹא הַגּוֹאֵל",

  // Subject for Google Calendar (Critical for calendar integration)
  eventSubject: "הברית של נתן מרדכי ושיראל מורדיפר",

  // Family/organizer names
  familyNames: "נתן מרדכי ושיראל מורדיפר",

  // Date in Hebrew calendar
  eventDateHebrew: "ח' טבת תשפ\"ו",

  // Date in Gregorian (CRITICAL: DD-MM-YYYY format for calendar)
  eventDateGregorian: "28-12-2025",

  // Day of week
  eventDay: "יום ראשון",

  // Venue Details
  venueName: "אולמי הגלריה",
  venueAddress: "החרושת 6, מגדל העמק, ישראל",
  venueDetails: "קבלת פנים - 15:00", // Include time for calendar extraction

  // GPS coordinates (Critical for Waze navigation)
  venueCoords: {
    lat: 32.66813981728459,
    lng: 35.24358878841101,
  },
  // ...
};
```

### Color Customization

Update the `colors` object to match your event theme:

```typescript
colors: {
  primary: '#2f4050',           // Main brand color
  secondary: '#e8c8af',         // Accent color for highlights
  accent: '#ffffff',            // Text/contrast color
  backgroundGradient: {
    from: '#faf8f5',            // Gradient start
    to: '#f0e6d8'               // Gradient end
  },
  buttonGradient: {
    from: '#2f4050',            // Button gradient start
    to: '#1e2a36'               // Button gradient end
  },
  buttonHoverGradient: {
    from: '#3b4d63',            // Hover state start
    to: '#141c24'               // Hover state end
  }
},
```

### Images & Media

```typescript
images: {
  background: '/baby_photo.avif'  // Background image path (place in /public folder)
},
```

### Messages & Text

```typescript
messages: {
  mainHeader: "בשבח והודיה להשם יתברך...",  // Main header text
  closing: "נשמח מאוד לראותכם"               // Closing message
}
```

### ⏱️ Time Extraction

The system automatically extracts the event time from `venueDetails` by looking for a time pattern (HH:MM). For example:

- Input: `"קבלת פנים - 15:00"`
- Extracted time: `15:00` (3:00 PM)

This time is used for Google Calendar integration.

### 🎯 How to Update for a New Event

1. Open [`src/app/config.ts`](src/app/config.ts)
2. Update all fields with your event details
3. Save the file
4. Rebuild or restart the dev server
5. All pages will automatically reflect the new configuration

---

## 📁 Project Structure

```
rsvp-invite/
├── src/
│   ├── app/
│   │   ├── config.ts                    # 🎯 Central configuration file (customize this!)
│   │   ├── layout.tsx                   # Root layout wrapper
│   │   ├── page.tsx                     # Login/authentication page
│   │   ├── globals.css                  # Global styles
│   │   ├── api/
│   │   │   └── rsvp/
│   │   │       └── route.ts             # REST API for RSVP operations
│   │   ├── invite/
│   │   │   ├── page.tsx                 # Public RSVP invitation form
│   │   │   └── utils.ts                 # Calendar and Waze URL builders
│   │   └── dashboard/
│   │       ├── page.tsx                 # Admin dashboard (RSVPs list)
│   │       ├── ExportButton.tsx         # Excel export component
│   │       ├── EditModal.tsx            # Edit RSVP form modal
│   │       └── ConfirmModal.tsx         # Delete confirmation modal
│   ├── lib/
│   │   └── supabaseAdmin.ts             # Supabase admin client initialization
│   └── middleware.ts                    # Dashboard authentication middleware
├── public/
│   └── baby_photo.avif                  # Background image (referenced in config)
├── package.json                         # Dependencies and scripts
├── tsconfig.json                        # TypeScript configuration
├── next.config.ts                       # Next.js configuration
├── tailwind.config.ts                   # Tailwind CSS configuration
└── eslint.config.mjs                    # ESLint configuration
```

---

## 🔐 Authentication & Security

### Dashboard Protection

The dashboard is protected by a **token-based authentication system**:

1. Users must enter a password (token) on the login page
2. The token is validated via **Next.js Middleware** (`src/middleware.ts`)
3. If valid, a secure HTTP-only cookie is set
4. Subsequent requests to `/dashboard/*` are protected

### To Set Your Dashboard Token:

1. Create a secure token (e.g., using a password manager)
2. Set the `DASHBOARD_TOKEN` environment variable in `.env.local`
3. Set `DASHBOARD_PROTECT=1` to enable authentication

### API Security

The RSVP API can also be protected by:

- Setting `DASHBOARD_PROTECT=1` to require Bearer token authentication on all API endpoints
- Or leaving it unprotected for public access

---

## 📱 Pages Overview

### 1. **Invitation Page** (`/invite`)

- Public-facing RSVP form
- Guests enter their name, phone, and party size
- Includes buttons for:
  - **Save to Calendar:** Redirects to Google Calendar with pre-filled event details
  - **View Directions:** Opens Waze with venue coordinates
- Features festive confetti animations on page load

### 2. **Dashboard** (`/dashboard`)

- Protected admin panel for event organizers
- **Features:**
  - View all RSVPs in a table format
  - Real-time guest count and statistics
  - Edit RSVP entries inline
  - Delete entries with confirmation
  - Export to Excel with formatted spreadsheets
- Requires dashboard token for access

### 3. **Login Page** (`/`)

- Token-based authentication
- Enter dashboard token to gain access
- Error handling for incorrect tokens

---

## 🚦 API Reference

### REST API: `/api/rsvp`

#### POST - Submit RSVP

```bash
curl -X POST http://localhost:3000/api/rsvp \
  -H "Content-Type: application/json" \
  -d '{"name": "John Doe", "phone": "+1234567890", "guests": 2}'
```

**Response:**

```json
{
  "ok": true,
  "inserted": [
    {
      "id": 1,
      "name": "John Doe",
      "phone": "+1234567890",
      "guests": 2,
      "created_at": "2025-12-28T15:00:00Z"
    }
  ]
}
```

#### GET - Retrieve all RSVPs

```bash
curl http://localhost:3000/api/rsvp \
  -H "Authorization: Bearer YOUR_DASHBOARD_TOKEN"
```

#### PUT - Update RSVP

```bash
curl -X PUT http://localhost:3000/api/rsvp \
  -H "Content-Type: application/json" \
  -d '{"id": 1, "name": "Jane Doe", "phone": "+9876543210", "guests": 3}'
```

#### DELETE - Remove RSVP

```bash
curl -X DELETE http://localhost:3000/api/rsvp \
  -H "Content-Type: application/json" \
  -d '{"id": 1}'
```

---

## 🎨 Customization Examples

### Change Event Colors

Edit `src/app/config.ts`:

```typescript
colors: {
  primary: '#c41e3a',      // Red (for Valentine's Day)
  secondary: '#ffd700',    // Gold
  accent: '#ffffff'
}
```

### Add a New Background Image

1. Place your image in `/public` folder (e.g., `my-background.jpg`)
2. Update config: `background: '/my-background.jpg'`

### Update Event Address & Venue

```typescript
venueAddress: "123 Main Street, New York, NY 10001",
venueName: "Grand Ballroom",
venueCoords: {
  lat: 40.7128,
  lng: -74.0060
}
```

---

## 📊 Export Data

The **Export to Excel** feature generates formatted spreadsheets with:

- Guest names
- Phone numbers
- Party size (number of guests)
- RSVP submission timestamp
- Hebrew locale formatting
- Auto-adjusted column widths

Perfect for planning seating, catering, and logistics!

---

## 🐛 Troubleshooting

### Calendar Integration Not Working

- ✅ Ensure `eventDateGregorian` is in **DD-MM-YYYY** format
- ✅ Ensure `venueDetails` contains a time in **HH:MM** format
- ✅ Verify `eventSubject` is not empty

### Waze Navigation Not Opening

- ✅ Check that `venueCoords.lat` and `venueCoords.lng` are valid numbers
- ✅ Or verify `venueAddress` is properly formatted

### Dashboard Access Denied

- ✅ Verify the `DASHBOARD_TOKEN` environment variable is set
- ✅ Check that `DASHBOARD_PROTECT=1` is configured
- ✅ Clear browser cookies and try again
- ✅ Ensure the token matches exactly (case-sensitive)

### Supabase Connection Error

- ✅ Verify `NEXT_PUBLIC_SUPABASE_URL` and keys are correct
- ✅ Ensure the `rsvp` table exists in your Supabase database
- ✅ Check Supabase project is active and not in read-only mode

---

## 📄 License

This project is provided as-is for event management purposes.

---

## 💬 Support & Contributing

For questions, issues, or feature requests, please open an issue in the repository or contact the development team.

---

## 🎉 Ready to Celebrate?

Your event management system is now ready to shine! Customize it, invite your guests, and create an unforgettable experience.

**Happy celebrating! 🥳**

---

### 📝 Quick Reference - Environment Variables

| Variable                        | Description                 | Example                         |
| ------------------------------- | --------------------------- | ------------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`      | Your Supabase project URL   | `https://abc.supabase.co`       |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous key      | `eyJh...`                       |
| `SUPABASE_SERVICE_ROLE_KEY`     | Supabase service role key   | `eyJh...`                       |
| `DASHBOARD_TOKEN`               | Token for dashboard access  | `my-secure-token-123`           |
| `DASHBOARD_PROTECT`             | Enable dashboard protection | `1` (enabled) or `0` (disabled) |

---

### 🔗 Useful Links

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Docs](https://supabase.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Waze URL Scheme](https://waze.com/ul)
- [Google Calendar Integration](https://developers.google.com/calendar)
