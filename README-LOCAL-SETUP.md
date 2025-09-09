# InSight DXP - Complete KYB Prototype

## Local Development Setup Guide

This package contains the complete InSight DXP prototype with hybrid risk assessment system, ready for local development.

## 📋 Prerequisites

Before running the prototype locally, ensure you have:

- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **Git** (optional, for version control)

## 🚀 Quick Start

### 1. Extract the Package
```bash
# Extract the exported package
tar -xzf insight-dxp-complete-export.tar.gz
cd insight-kyb-complete/
```

### 2. Install Dependencies
```bash
# Install all required packages
npm install

# Or if you prefer yarn
yarn install
```

### 3. Start Development Server
```bash
# Start the development server
npm run dev

# Or with yarn
yarn dev
```

### 4. Open in Browser
The application will be available at:
- **Local:** http://localhost:5173/
- **Network:** http://[your-ip]:5173/

## 📁 Project Structure

```
insight-kyb-complete/
├── src/
│   ├── components/           # React components
│   │   ├── DocumentUpload.jsx
│   │   ├── DataExtraction.jsx
│   │   ├── EnhancedDiscrepancyDetection.jsx
│   │   ├── APIValidation.jsx
│   │   ├── FixedHybridRiskAssessment.jsx
│   │   ├── OngoingMonitoring.jsx
│   │   ├── AnalyticsDashboard.jsx
│   │   ├── AssetIntelligence.jsx
│   │   └── APIBrokerMarketplace.jsx
│   ├── App.jsx              # Main application component
│   ├── App.css              # Global styles
│   └── main.jsx             # Application entry point
├── public/                  # Static assets
├── package.json             # Dependencies and scripts
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind CSS configuration
└── README-LOCAL-SETUP.md   # This file
```

## 🛠️ Available Scripts

```bash
# Development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Lint code (if configured)
npm run lint
```

## 🎯 Key Features

### **Complete KYB Workflow:**
1. **Document Upload** - Drag & drop interface with validation
2. **Data Extraction** - AI-powered OCR simulation
3. **Discrepancy Detection** - Cross-document validation
4. **API Validation** - External data source verification
5. **Risk Assessment** - Hybrid scoring with policy versioning
6. **Ongoing Monitoring** - Continuous compliance tracking

### **Hybrid Risk Assessment System:**
- **Policy-versioned scoring** (v2.2.0)
- **Rule-based engine** with deterministic logic
- **AI contextual overlay** (bounded ±20 points)
- **Decision precedence:** Hard Stop → Disagreement → Normal
- **Built-in sanity tests** (Test A/B/C)
- **Complete audit trail** with compliance logging

### **Enterprise Features:**
- **Operations Intelligence** - KPI dashboard and analytics
- **Asset Intelligence** - Corporate asset tracking
- **API Marketplace** - Verified API catalog
- **Preview Mode** - Test workflow without uploads
- **Responsive design** - Mobile and tablet support

## 🔧 Configuration

### Vite Configuration
The `vite.config.js` is configured for:
- React with hot reload
- Tailwind CSS integration
- Path aliases (@/ for src/)
- External host access (0.0.0.0)

### Tailwind Configuration
Custom enterprise styling with:
- Professional color palette
- Custom component classes
- Responsive breakpoints
- Accessibility features

## 🎨 Styling System

The application uses a custom enterprise design system:

```css
/* Key CSS Classes */
.enterprise-card          /* Professional card styling */
.enterprise-button-primary /* Primary action buttons */
.enterprise-button-secondary /* Secondary buttons */
.nav-button-active        /* Active navigation state */
.loading-spinner          /* Loading animations */
.container-enterprise     /* Main container layout */
```

## 🧪 Testing Features

### Built-in Sanity Tests
The risk assessment module includes three test scenarios:

- **Test A (Normal):** Standard risk evaluation
- **Test B (Disagreement):** Model disagreement scenario
- **Test C (Hard Stop):** Sanctions match scenario

### Preview Mode
Test the complete workflow without file uploads by using the preview functionality.

## 🔒 Security & Compliance

### Risk Assessment Features:
- **Policy versioning** for regulatory compliance
- **Audit trail logging** with timestamps
- **Decision precedence** logic for consistency
- **Hard stop protection** for critical risks
- **Explainable AI** with document references

## 📱 Responsive Design

The application is fully responsive and tested on:
- **Desktop** (1920x1080 and above)
- **Laptop** (1366x768 and above)
- **Tablet** (768x1024 and above)
- **Mobile** (375x667 and above)

## 🐛 Troubleshooting

### Common Issues:

**Port already in use:**
```bash
# Kill process on port 5173
npx kill-port 5173
npm run dev
```

**Dependencies not installing:**
```bash
# Clear npm cache
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

**Build errors:**
```bash
# Check Node.js version
node --version  # Should be v18+
npm --version   # Should be v8+
```

## 📞 Support

For technical issues or questions:
1. Check the browser console for error messages
2. Verify all dependencies are installed correctly
3. Ensure Node.js version compatibility
4. Check network connectivity for external resources

## 🚀 Deployment

### Production Build:
```bash
# Create optimized production build
npm run build

# The dist/ folder contains deployable files
# Upload dist/ contents to your web server
```

### Environment Variables:
No environment variables required for basic functionality.

## 📄 License

This prototype is for demonstration purposes. All rights reserved.

---

**InSight DXP - Enterprise KYB Platform**  
*Hybrid Risk Assessment with AI-Powered Due Diligence*

