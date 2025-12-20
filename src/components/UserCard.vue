<script setup lang="ts">
import type { User } from '@/api/users/users.types'
import { Button, Card } from 'primevue'

defineProps<{
  user: User
}>()
defineEmits(['confirm-delete-user'])
</script>

<template>
  <Card style="width: 25rem; overflow: hidden">
    <template #title>
      <div class="flex flex-column items-center gap-4">
        <img v-if="user.avatar" :src="user.avatar" class="max-h-12 max-w-12 rounded-full" />
        <span>{{ `${user.firstName} ${user.lastName}` }}</span>
      </div>
    </template>
    <template #subtitle>{{ user.email }}</template>
    <template #content>
      <p class="m-0">
        This user is from <b>{{ user.country.name }}</b> and has the role of
        <b>{{ user.role.name }}</b>
      </p>
    </template>
    <template #footer>
      <div class="flex gap-4 mt-1 justify-end">
        <Button
          icon="pi pi-trash"
          variant="outlined"
          rounded
          severity="danger"
          @click="$emit('confirm-delete-user', user)"
        />
      </div>
    </template>
  </Card>
</template>
