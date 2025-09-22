# PhantomX Profile Dashboard - SQL Installation Guide

## 🚀 Setup Instructions

### Step 1: Access Supabase SQL Editor
1. Go to your Supabase dashboard: [https://app.supabase.com/project/ingixqvqnrgdtwknfvzz](https://app.supabase.com/project/ingixqvqnrgdtwknfvzz)
2. Click on **"SQL Editor"** in the left sidebar
3. Click **"New Query"**

### Step 2: Run the Profile Dashboard Queries
1. Copy the entire content from `profile_dashboard_queries.sql`
2. Paste it into the SQL Editor
3. Click **"Run"** to execute all queries

### Step 3: Verify Installation
Run this query to test if everything is working:
```sql
-- Test the profile function
SELECT get_user_profile_with_stats(auth.uid());
```

### Step 4: Enable Authentication (if not done already)
1. Go to **Authentication > Settings**
2. Make sure these are configured:
   - **Site URL**: `http://localhost:3000`
   - **Redirect URLs**: `http://localhost:3000/**`
   - **Enable email signup**: ON

## 📋 What These Queries Do

### 🏗️ Database Enhancements
- **Enhanced user_profiles table** with additional fields like bio, location, timezone
- **Automatic timestamp updates** for profile changes
- **Activity tracking** for user actions

### 🔧 Profile Management Functions
- `get_user_profile_with_stats()` - Gets complete profile with statistics
- `update_user_profile_safe()` - Safely updates profile with validation
- `check_and_award_achievements()` - Awards achievements automatically
- `log_user_activity()` - Tracks user actions

### 📊 Dashboard Views
- `user_dashboard_summary` - Complete dashboard data in one view
- Profile completion percentage calculation
- Statistics for labs, courses, achievements

### 🏆 Achievement System
- Automatic achievement tracking
- Points system for user engagement
- Achievement validation and awarding

## 🔍 Key Features Enabled

### ✅ Profile Editing
- ✅ Real-time profile updates
- ✅ Form validation and error handling
- ✅ Activity logging for all changes
- ✅ Automatic achievement checks

### ✅ Dashboard Statistics
- ✅ Profile completion percentage
- ✅ Labs and courses completed
- ✅ Total achievements and points
- ✅ Account activity tracking

### ✅ Security
- ✅ Row Level Security (RLS) policies
- ✅ User can only edit their own profile
- ✅ Secure function execution
- ✅ SQL injection protection

## 🧪 Testing the Implementation

### Test Profile Updates
```javascript
// In your browser console (after logging in)
// This will test the profile update functionality
fetch('/api/test-profile', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    first_name: 'Test',
    last_name: 'User',
    company: 'Test Company'
  })
})
```

### Test Dashboard Data
```sql
-- Run in Supabase SQL Editor (after signing up)
SELECT * FROM user_dashboard_summary WHERE id = auth.uid();
```

## 🎯 Expected Results

After installation, your dashboard will have:

1. **✅ Editable Profile Section**
   - All fields can be edited and saved
   - Real-time validation and error handling
   - Automatic activity logging

2. **📊 Dynamic Statistics**
   - Profile completion percentage
   - Achievement counts and points
   - Activity tracking

3. **🏆 Achievement System**
   - "First Login" achievement (automatic)
   - "Profile Complete" achievement (when all fields filled)
   - Points accumulation system

4. **🔐 Secure Operations**
   - Users can only edit their own profiles
   - All database operations are logged
   - RLS policies protect user data

## 🚨 Troubleshooting

### Common Issues:

**❌ "Function does not exist" error:**
- Make sure you ran ALL the SQL from `profile_dashboard_queries.sql`
- Check that the functions were created successfully

**❌ "Permission denied" error:**
- Verify RLS policies are set up correctly
- Make sure user is authenticated

**❌ Profile updates not working:**
- Check browser console for detailed error messages
- Verify the user is logged in with `auth.uid()`

**❌ Achievements not appearing:**
- Run `SELECT check_and_award_achievements(auth.uid());` manually
- Check if user meets achievement criteria

## 📞 Support

If you encounter issues:
1. Check the browser console for error messages
2. Verify all SQL queries executed successfully
3. Test with a fresh user registration
4. Check Supabase logs in the dashboard

The profile dashboard should now be fully functional with editable profiles, statistics tracking, and achievement system! 🎉
