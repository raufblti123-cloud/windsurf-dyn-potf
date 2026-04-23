# Dynamic Portfolio System

A production-ready, fully dynamic portfolio web application with a professional admin panel built with Next.js, MongoDB, and modern web technologies.

## 🚀 Features

### 🌐 Public Portfolio Website
- **Modern Dark Theme**: Professional design with smooth animations
- **Fully Responsive**: Works perfectly on mobile and desktop
- **Dynamic Content**: All content managed through admin panel
- **SEO Optimized**: Meta tags and semantic HTML
- **Smooth Animations**: Framer Motion powered transitions

### 🔐 Professional Admin Panel
- **Secure Authentication**: JWT-based login system
- **Dashboard Analytics**: Overview of portfolio content
- **CRUD Operations**: Complete management for all content
- **Modern UI**: SaaS-style interface with dark theme
- **Real-time Updates**: Changes reflect instantly on portfolio

### 📊 Content Management
- **Profile Management**: Update personal information and bio
- **Projects Portfolio**: Add/edit projects with images and links
- **Services Management**: Offer freelance services
- **Skills Organization**: Categorized skill display
- **Image Upload**: Cloudinary integration for media

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 (App Router), React 18, Tailwind CSS
- **Backend**: Next.js API Routes, Node.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT tokens with HTTP-only cookies
- **Image Storage**: Cloudinary
- **Animations**: Framer Motion
- **UI Components**: Lucide React icons
- **Notifications**: React Hot Toast

## 📁 Project Structure

```
dynamic-portfolio/
├── app/                    # Next.js App Router
│   ├── admin/             # Admin panel pages
│   │   ├── login/         # Admin authentication
│   │   ├── page.tsx       # Dashboard
│   │   ├── profile/       # Profile management
│   │   ├── projects/      # Project CRUD
│   │   ├── services/      # Service CRUD
│   │   └── skills/        # Skill CRUD
│   ├── api/               # API routes
│   │   ├── auth/          # Authentication endpoints
│   │   ├── profile/       # Profile API
│   │   ├── projects/      # Projects API
│   │   ├── services/      # Services API
│   │   ├── skills/        # Skills API
│   │   └── upload/        # Image upload
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # Reusable components
│   ├── admin/             # Admin panel components
│   ├── portfolio/         # Portfolio components
│   └── ui/                # UI components
├── lib/                   # Utility libraries
│   ├── auth.ts            # Authentication utilities
│   └── mongodb.ts         # Database connection
├── models/                # Mongoose schemas
│   ├── User.ts            # Admin user model
│   ├── Profile.ts         # Profile model
│   ├── Project.ts         # Project model
│   ├── Service.ts         # Service model
│   └── Skill.ts           # Skill model
├── utils/                 # Helper functions
└── public/                # Static assets
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- MongoDB Atlas account
- Cloudinary account (for image uploads)

### 1. Clone and Install

```bash
git clone <repository-url>
cd dynamic-portfolio
npm install
```

### 2. Environment Setup

Copy the environment template and configure your variables:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your configuration:

```env
# Database Configuration
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio?retryWrites=true&w=majority

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your-cloudinary-cloud-name
CLOUDINARY_API_KEY=your-cloudinary-api-key
CLOUDINARY_API_SECRET=your-cloudinary-api-secret

# Next.js Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-nextauth-secret-key
```

### 3. Setup MongoDB Atlas

1. Create a free MongoDB Atlas account
2. Create a new cluster
3. Get your connection string
4. Add it to `MONGODB_URI` in your `.env.local`

### 4. Setup Cloudinary (Optional)

1. Create a free Cloudinary account
2. Get your API credentials from the dashboard
3. Add them to your `.env.local`

### 5. Run the Application

```bash
npm run dev
```

Visit `http://localhost:3000` to see your portfolio.

## 🔐 Admin Access

1. Navigate to `http://localhost:3000/admin/login`
2. Create your admin account (first time only)
3. Log in to access the admin panel

## 📚 Admin Panel Features

### Dashboard
- Overview of all portfolio content
- Quick stats and navigation
- Recent activity monitoring

### Profile Management
- Update personal information
- Edit professional title and bio
- Configure hero section content
- Manage resume download

### Projects CRUD
- Add new projects with images
- Edit existing project details
- Organize project order
- Add tech stack and links

### Services Management
- Create freelance service offerings
- Set pricing information
- Feature important services
- Organize service categories

### Skills Organization
- Add technical skills
- Categorize by type (Frontend, Backend, etc.)
- Set proficiency levels
- Reorder skills display

## 🎨 Customization

### Colors and Theme
Edit `tailwind.config.js` to customize the color scheme:

```javascript
theme: {
  extend: {
    colors: {
      primary: '#0ea5e9',    // Change primary color
      secondary: '#8b5cf6',  // Change secondary color
      accent: '#f59e0b',     // Change accent color
      dark: '#0f172a',       // Change dark theme
      darker: '#020617',     // Change darker theme
    }
  }
}
```

### Fonts
Update `app/globals.css` to change fonts:

```css
body {
  font-family: 'Your-Font', sans-serif;
}
```

### Animations
Modify Framer Motion animations in individual components to adjust transitions and effects.

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Manual Deployment

```bash
# Build for production
npm run build

# Start production server
npm start
```

## 🔧 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `MONGODB_URI` | MongoDB connection string | ✅ |
| `JWT_SECRET` | JWT token secret | ✅ |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name | ❌ |
| `CLOUDINARY_API_KEY` | Cloudinary API key | ❌ |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret | ❌ |
| `NEXTAUTH_URL` | Next.js auth URL | ✅ |
| `NEXTAUTH_SECRET` | Next.js auth secret | ✅ |

## 📱 Mobile Responsiveness

The application is fully responsive and includes:
- Mobile-first design approach
- Touch-friendly interfaces
- Optimized navigation for mobile devices
- Responsive grid layouts

## 🔒 Security Features

- JWT-based authentication with HTTP-only cookies
- Protected API routes
- Input validation and sanitization
- Secure environment variable handling
- CORS protection
- Rate limiting ready

## 🐛 Troubleshooting

### Common Issues

**MongoDB Connection Error**
- Verify your MongoDB URI is correct
- Check network access in MongoDB Atlas
- Ensure IP whitelist includes your deployment IP

**Authentication Issues**
- Clear browser cookies
- Verify JWT_SECRET is set
- Check environment variables are loaded

**Image Upload Issues**
- Verify Cloudinary credentials
- Check Cloudinary folder permissions
- Ensure image URLs are accessible

**Build Errors**
- Run `npm install` to ensure all dependencies
- Check Node.js version (18+ required)
- Verify environment variables are set

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For support and questions:
- Email: raufblti123@gmail.com
- Create an issue in the repository
- Check the troubleshooting section above

---

**Built with ❤️ by Rauf Khan**
