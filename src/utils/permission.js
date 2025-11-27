// Update your permission utils
export const hasPermission = (permission) => {
  try {
    const adminData = localStorage.getItem('adminData')
    if (!adminData) return false
    
    const admin = JSON.parse(adminData)
    
    if (admin.role === 'SuperAdmin') {
      return true
    }
    
    const permissionsStr = localStorage.getItem('userPermissions')
    if (!permissionsStr) return false
    
    const permissions = JSON.parse(permissionsStr)
    
    return Array.isArray(permissions) && permissions.includes(permission)
  } catch (error) {
    console.error('Error checking permissions:', error)
    return false
  }
}

export const getUserRole = () => {
  try {
    const adminData = localStorage.getItem('adminData')
    if (!adminData) return null
    
    const admin = JSON.parse(adminData)
    return admin.role
  } catch (error) {
    console.error('Error getting user role:', error)
    return null
  }
}