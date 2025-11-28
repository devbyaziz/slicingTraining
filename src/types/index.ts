// TypeScript type definitions
// Define your types and interfaces here

// Example: User type
export interface User {
  id: string
  name: string
  email: string
  avatar?: string
}

// Example: API Response type
export interface ApiResponse<T> {
  data: T
  message: string
  success: boolean
}

// Example: Form data type
export interface LoginFormData {
  email: string
  password: string
}
