# MedBookInd - Page Documentation

## High-Level Overview

**Objective:** Design and implement a comprehensive healthcare management system providing role-based dashboards, patient management, appointment scheduling, and practice configuration with modern UI/UX principles for enhanced healthcare professional productivity.

**Key Modules:**
- Authentication & Authorization
- Role-Based Dashboards (Admin, Doctor, Staff, Patient)
- Patient Management System
- Appointment & Consultation Management
- Practice Configuration & Settings
- Onboarding & Setup
- Treatment & Payment Configuration

## UX/UI Design Principles

- **Minimalistic Design** with intuitive layouts and clean interfaces
- **Responsive Layout** (mobile, tablet, desktop) with adaptive components
- **Role-Based Custom Views** (Admin, Doctor, Staff, Patient dashboards)
- **Data Visualization** through charts, graphs, and KPI cards
- **Real-time Updates** via WebSocket connections
- **Dark/Light Mode** support for user preference
- **Accessibility** compliance with WCAG guidelines
- **Consistent Design System** using Tailwind CSS components
- **Interactive Elements** with smooth transitions and feedback

## Technologies Used

**Frontend:**
- React 18+ with TypeScript
- Tailwind CSS for styling
- Radix UI for accessible components
- Lucide React for icons
- React Router for navigation
- React Hook Form for form management

**Charts & Visualization:**
- Recharts for data visualization
- Custom KPI cards and metrics

**Backend Integration:**
- .NET 8 Web API
- JWT Authentication with Role-based Access
- SignalR for real-time updates

**State Management:**
- React Context API
- Custom hooks for data management

## Page Documentation Structure

### 1. Authentication Pages

#### 1.1 Login/Register Page (`/auth`)
**Purpose:** User authentication and registration
**Key Features:**
- Multi-mode form (Login/Register/Forgot Password/Reset Password)
- OTP verification system
- Password strength indicator
- Role-based registration
- Responsive design with gradient backgrounds

**Components:**
- Form validation with error handling
- Password strength meter
- OTP input with auto-focus
- Loading states and success feedback

**Sample Image Placeholder:** `[Login Form with gradient background, form fields, and validation states]`

### 2. Dashboard Pages

#### 2.1 Admin Dashboard (`/dashboard/admin`)
**Purpose:** Comprehensive practice management overview
**Key Features:**
- Practice-wide statistics and KPIs
- User management overview
- System configuration access
- Financial metrics and reports

**Components:**
- KPI cards (Total Patients, Appointments, Revenue)
- User activity charts
- Quick action buttons
- System status indicators

**Sample Image Placeholder:** `[Admin dashboard with KPI cards, charts, and management tools]`

#### 2.2 Doctor Dashboard (`/dashboard/doctor`)
**Purpose:** Doctor-specific patient and appointment management
**Key Features:**
- Today's appointments overview
- Patient consultation queue
- Treatment history
- Schedule management

**Components:**
- Appointment timeline
- Patient list with status
- Treatment statistics
- Quick consultation tools

**Sample Image Placeholder:** `[Doctor dashboard with appointment timeline and patient queue]`

#### 2.3 Staff Dashboard (`/dashboard/staff`)
**Purpose:** Administrative staff workflow management
**Key Features:**
- Patient check-in/check-out
- Appointment scheduling
- Patient registration
- Basic reporting

**Components:**
- Check-in interface
- Appointment calendar
- Patient search
- Quick registration form

**Sample Image Placeholder:** `[Staff dashboard with check-in interface and appointment calendar]`

#### 2.4 Patient Dashboard (`/dashboard/patient`)
**Purpose:** Patient self-service portal
**Key Features:**
- Appointment history
- Upcoming appointments
- Treatment progress
- Personal information management

**Components:**
- Appointment cards
- Progress indicators
- Personal info forms
- Communication tools

**Sample Image Placeholder:** `[Patient dashboard with appointment cards and personal info]`

### 3. Patient Management Pages

#### 3.1 Patient Profile (`/patients/profile`)
**Purpose:** Comprehensive patient information management
**Key Features:**
- Personal information
- Medical history
- Insurance details
- Appointment history

**Components:**
- Tabbed interface (Personal, Medical, Insurance, History)
- Form sections with validation
- Document upload
- Appointment timeline

**Sample Image Placeholder:** `[Patient profile with tabbed interface and form sections]`

#### 3.2 New Patient Form (`/patients/new`)
**Purpose:** Patient registration and onboarding
**Key Features:**
- Multi-step registration form
- Address validation
- Insurance information
- Emergency contacts

**Components:**
- Step-by-step wizard
- Form validation
- Address autocomplete
- File upload for documents

**Sample Image Placeholder:** `[Multi-step patient registration form with progress indicator]`

### 4. Configuration Pages

#### 4.1 Treatment Configuration (`/configuration/treatment`)
**Purpose:** Treatment plans and add-ons management
**Key Features:**
- Treatment categories
- Treatment plans with pricing
- Add-ons configuration
- Duration settings

**Components:**
- Category management
- Plan creation forms
- Pricing tables
- Add-on configuration

**Sample Image Placeholder:** `[Treatment configuration with categories, plans, and pricing tables]`

#### 4.2 Patient Configuration (`/configuration/patient`)
**Purpose:** Patient form field customization
**Key Features:**
- Required field configuration
- Custom field settings
- Form layout management
- Field validation rules

**Components:**
- Toggle switches for fields
- Field descriptions
- Save/reset functionality
- Preview mode

**Sample Image Placeholder:** `[Patient configuration with toggle switches and field descriptions]`

#### 4.3 Payment Configuration (`/configuration/payment`)
**Purpose:** Payment methods and settings
**Key Features:**
- Payment method setup
- Fee structure
- Discount configuration
- Billing settings

**Components:**
- Payment method forms
- Fee configuration
- Discount rules
- Billing templates

**Sample Image Placeholder:** `[Payment configuration with payment methods and fee structure]`

#### 4.4 Appointment Configuration (`/configuration/appointment`)
**Purpose:** Appointment scheduling settings
**Key Features:**
- Time slot configuration
- Booking rules
- Cancellation policies
- Notification settings

**Components:**
- Time slot management
- Rule configuration
- Policy settings
- Notification preferences

**Sample Image Placeholder:** `[Appointment configuration with time slots and booking rules]`

### 5. Settings Pages

#### 5.1 Practice Settings (`/settings/practice`)
**Purpose:** Practice information and branding
**Key Features:**
- Practice details
- Logo and branding
- Contact information
- Business hours

**Components:**
- Practice info forms
- Logo upload
- Contact details
- Business hours setup

**Sample Image Placeholder:** `[Practice settings with logo upload and business information]`

#### 5.2 User Settings (`/settings/users`)
**Purpose:** User management and permissions
**Key Features:**
- User list and roles
- Permission management
- User creation/editing
- Role assignment

**Components:**
- User table with actions
- Role selection
- Permission matrix
- User forms

**Sample Image Placeholder:** `[User settings with user table and role management]`

#### 5.3 Location Settings (`/settings/locations`)
**Purpose:** Multi-location practice management
**Key Features:**
- Location management
- Address configuration
- Staff assignment
- Location-specific settings

**Components:**
- Location cards
- Address forms
- Staff assignment
- Location settings

**Sample Image Placeholder:** `[Location settings with location cards and address forms]`

### 6. Consultation Management

#### 6.1 Consultation Manager (`/consult-manager`)
**Purpose:** Real-time consultation workflow
**Key Features:**
- Patient queue management
- Consultation status tracking
- Treatment notes
- Follow-up scheduling

**Components:**
- Patient queue
- Status indicators
- Treatment forms
- Follow-up scheduling

**Sample Image Placeholder:** `[Consultation manager with patient queue and status tracking]`

### 7. Onboarding Pages

#### 7.1 Practice Onboarding (`/onboarding`)
**Purpose:** New practice setup and configuration
**Key Features:**
- Practice registration
- Location setup
- User creation
- Initial configuration

**Components:**
- Multi-step setup wizard
- Form validation
- Progress indicators
- Configuration options

**Sample Image Placeholder:** `[Onboarding wizard with progress indicator and setup forms]`

## Advanced Features

**Real-Time Notifications:**
- Appointment reminders
- Patient check-ins
- Consultation status updates
- System alerts

**Smart Filters:**
- Date range selection
- Doctor/Staff filtering
- Patient search
- Status-based filtering

**Role-Based Access:**
- Admin: Full system access
- Doctor: Patient and appointment management
- Staff: Administrative tasks
- Patient: Self-service portal

**Data Export:**
- Patient reports
- Appointment summaries
- Financial reports
- Treatment statistics

## Implementation Guidelines

**Component Structure:**
- Reusable UI components in `/components/ui`
- Page-specific components in respective directories
- Custom hooks for data management
- Context providers for state management

**Styling Approach:**
- Tailwind CSS for utility-first styling
- Custom CSS variables for theming
- Responsive design with mobile-first approach
- Accessibility-focused component design

**Performance Optimization:**
- Lazy loading for routes
- Memoization for expensive components
- Optimized bundle splitting
- Efficient state management

**Testing Strategy:**
- Unit tests for components
- Integration tests for pages
- E2E tests for critical workflows
- Accessibility testing

---

*This documentation serves as a comprehensive guide for developers, designers, and stakeholders to understand the MedBookInd application's page structure, features, and implementation requirements.* 