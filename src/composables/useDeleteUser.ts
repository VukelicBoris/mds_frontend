import { usersApi } from '@/api/users/users.api'
import type { User } from '@/api/users/users.types'
import { ref } from 'vue'

export function useDeleteUser(refetchFunction: () => Promise<void>) {
  const selectedUser = ref<User | null>(null)
  const deleteUserDialog = ref<boolean>(false)
  const deletingUser = ref<boolean>(false)

  const confirmDeleteUser = (user: User) => {
    selectedUser.value = user
    deleteUserDialog.value = true
  }
  const cancelDelete = () => {
    deleteUserDialog.value = false
    selectedUser.value = null
  }
  const deleteUser = async () => {
    if (selectedUser.value?.id) {
      try {
        deletingUser.value = true
        await usersApi.delete(selectedUser.value?.id)
        refetchFunction()
        deletingUser.value = false
        deleteUserDialog.value = false
        selectedUser.value = null
      } catch (error) {
        console.log(error)
      }
    }
  }

  return {
    selectedUser,
    deleteUserDialog,
    deletingUser,
    confirmDeleteUser,
    cancelDelete,
    deleteUser,
  }
}
