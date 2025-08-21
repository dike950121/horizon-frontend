import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

// Create a single instance for client-side use with session persistence
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    storageKey: 'horizon-auth',
    storage: typeof window !== 'undefined' ? window.localStorage : undefined
  }
})

// Create admin instance for server-side operations (only if service key exists)
export const supabaseAdmin = supabaseServiceKey 
  ? createClient(supabaseUrl, supabaseServiceKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false
      }
    })
  : null

// Export the client instance
export default supabase

// Token refresh function
export const refreshToken = async () => {
  try {
    const { data: { session }, error } = await supabase.auth.refreshSession()
    if (error) throw error
    return session
  } catch (error) {
    console.error('Error refreshing token:', error)
    return null
  }
}

// Function to ensure default admin user exists (only if admin client exists)
export const ensureDefaultAdminOnServer = async () => {
  if (!supabaseAdmin) {
    console.warn('Admin client not available - service role key missing')
    return
  }

  try {
    // Check if admin user exists
    const { data: existingAdmin } = await supabaseAdmin
      .from('users')
      .select('*')
      .eq('role', 'admin')
      .limit(1)

    if (!existingAdmin || existingAdmin.length === 0) {
      // Create default admin user if none exists
      const { error } = await supabaseAdmin.auth.admin.createUser({
        email: 'admin@horizon.com',
        password: 'admin123456',
        email_confirm: true,
        user_metadata: {
          role: 'admin',
          name: 'Default Admin'
        }
      })

      if (error) {
        console.error('Error creating default admin:', error)
      } else {
        console.log('Default admin user created successfully')
      }
    }
  } catch (error) {
    console.error('Error ensuring default admin:', error)
  }
}
