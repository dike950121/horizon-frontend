# Authentication System Guide

This guide explains how to use the enhanced authentication system that ensures user login data is remembered after page refreshes.

## Overview

The authentication system has been enhanced with:
- **Persistent Sessions**: User authentication state is maintained across page refreshes
- **Automatic Token Refresh**: Access tokens are automatically refreshed before expiration
- **Local Storage Backup**: Authentication data is backed up in localStorage for reliability
- **Protected Routes**: Easy-to-use components for securing pages and components

## Key Components

### 1. AuthContext (`components/Auth/AuthContext.tsx`)

The main authentication context that manages:
- User authentication state
- Session management
- Automatic token refresh
- Local storage persistence

### 2. useAuthState Hook (`components/Auth/useAuthState.ts`)

A custom hook that provides easy access to:
- Authentication status
- User data
- Admin privileges
- KYC status
- Authentication actions

### 3. ProtectedRoute Component (`components/Auth/ProtectedRoute.tsx`)

A component that protects routes based on:
- Authentication requirements
- Admin role requirements
- User status checks

## Usage Examples

### Basic Authentication Check

```tsx
import { useAuthState } from '@/components/Auth';

function MyComponent() {
  const { isAuthenticated, user, loading } = useAuthState();

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    return <div>Please log in</div>;
  }

  return <div>Welcome, {user.email}!</div>;
}
```

### Protected Route

```tsx
import { ProtectedRoute } from '@/components/Auth';

function AdminPage() {
  return (
    <ProtectedRoute requireAuth={true} requireAdmin={true}>
      <div>Admin content here</div>
    </ProtectedRoute>
  );
}
```

### Using Higher-Order Component

```tsx
import { withAuth } from '@/components/Auth';

function AdminPage() {
  return <div>Admin content here</div>;
}

export default withAuth(AdminPage, { requireAuth: true, requireAdmin: true });
```

### Accessing User Data

```tsx
import { useAuthState } from '@/components/Auth';

function UserProfile() {
  const { 
    userData, 
    userInfo, 
    isAdmin, 
    kycStatus, 
    refreshUserData 
  } = useAuthState();

  return (
    <div>
      <h1>Profile</h1>
      <p>Email: {userData?.email}</p>
      <p>Role: {userData?.role}</p>
      <p>KYC Status: {kycStatus}</p>
      {isAdmin && <p>Admin privileges</p>}
      <button onClick={refreshUserData}>Refresh Data</button>
    </div>
  );
}
```

## Authentication Flow

### 1. User Login
1. User enters credentials
2. Supabase authenticates user
3. Session data is stored in localStorage
4. User data is fetched from database
5. Authentication state is updated

### 2. Page Refresh
1. AuthContext initializes on mount
2. Stored session is retrieved from localStorage
3. Token validity is verified with Supabase
4. User data is restored from localStorage
5. Authentication state is maintained

### 3. Automatic Token Refresh
1. Tokens are refreshed every 14 minutes
2. New tokens are stored in localStorage
3. Authentication state is updated seamlessly

### 4. User Logout
1. Supabase session is terminated
2. All stored data is cleared
3. User is redirected to login page

## Storage Keys

The system uses the following localStorage keys:
- `horizon-auth`: Supabase session data
- `userData`: Complete user data from database
- `userInfo`: Essential user information
- `accessToken`: Current access token

## Error Handling

The system handles various error scenarios:
- Invalid/expired tokens
- Network failures
- Database errors
- User blocking

## Security Features

- **Token Validation**: All stored tokens are validated on restoration
- **Automatic Cleanup**: Invalid data is automatically removed
- **Role-Based Access**: Admin routes are protected
- **Status Checking**: Blocked users are automatically signed out

## Best Practices

### 1. Always Use Protected Routes
```tsx
// Good
<ProtectedRoute requireAuth={true}>
  <SensitiveContent />
</ProtectedRoute>

// Avoid
{isAuthenticated && <SensitiveContent />}
```

### 2. Handle Loading States
```tsx
const { loading, isAuthenticated } = useAuthState();

if (loading) {
  return <LoadingSpinner />;
}
```

### 3. Use the Hook for State Access
```tsx
// Good
const { userData } = useAuthState();

// Avoid
const [userData] = useAtom(userDataAtom);
```

### 4. Refresh User Data When Needed
```tsx
const { refreshUserData } = useAuthState();

// After important actions
await updateUserProfile();
await refreshUserData(); // Refresh from database
```

## Troubleshooting

### User Not Staying Logged In
1. Check if localStorage is enabled
2. Verify Supabase configuration
3. Check browser console for errors

### Admin Access Issues
1. Verify user role in database
2. Check if user is blocked
3. Ensure proper route protection

### Token Refresh Issues
1. Check network connectivity
2. Verify Supabase service status
3. Check browser console for errors

## Migration from Old System

If you're updating existing code:

1. Replace direct atom usage with `useAuthState` hook
2. Wrap protected pages with `ProtectedRoute` component
3. Remove manual session checking logic
4. Update authentication state access patterns

## API Integration

The system automatically includes authentication headers for API calls:

```tsx
const { token } = useAuthState();

// Use token in API calls
const response = await fetch('/api/protected', {
  headers: {
    'Authorization': `Bearer ${token}`
  }
});
```

## Performance Considerations

- Authentication state is cached in localStorage
- Database queries are minimized
- Token refresh happens in background
- Loading states prevent unnecessary renders

## Testing

Test the authentication system with:
- Page refreshes
- Browser restarts
- Network interruptions
- Token expiration
- Role-based access
- User blocking scenarios
