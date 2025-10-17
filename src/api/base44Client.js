import { createClient } from '@base44/sdk';
// import { getAccessToken } from '@base44/sdk/utils/auth-utils';

// Create a client with authentication required
export const base44 = createClient({
  appId: "68f1a8df21531359b12e1164", 
  requiresAuth: true // Ensure authentication is required for all operations
});
