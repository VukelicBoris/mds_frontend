<script setup lang="ts">
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import {
  AutoComplete,
  Button,
  Dialog,
  FloatLabel,
  InputText,
  Paginator,
  Select,
  ProgressSpinner,
} from 'primevue'
import UserCard from '@/components/UserCard.vue'
import { useUsers } from '@/composables/useUsers'

const {
  users,
  total,
  countrySuggestions,
  selectedCountry,
  roleSuggestions,
  selectedRole,
  searchInput,
  sort,
  sortOptions,
  order,
  orderOptions,
  selectedUser,
  deleteUserDialog,
  deletingUser,
  confirmDeleteUser,
  cancelDelete,
  deleteUser,
  handleRoleSearch,
  handleRoleSelection,
  handleCountrySearch,
  handleCountrySelection,
  handleSortChange,
  handleOrderChange,
  handleClearFilters,
  handlePageChange,
  first,
  limit,
  isLoading,
} = useUsers()
</script>

<template>
  <div class="flex flex-col p-4 grow-1 users-wrapper">
    <h1 class="text-4xl font-bold">Users</h1>
    <div class="flex flex-row justify-between items-start mt-6">
      <div class="flex flex-row gap-x-4 gap-y-6 flex-wrap">
        <FloatLabel>
          <InputText id="search" v-model="searchInput" />
          <label for="search">Search</label>
        </FloatLabel>
        <FloatLabel>
          <AutoComplete
            v-model="selectedRole"
            optionLabel="name"
            dropdown
            :suggestions="roleSuggestions"
            @complete="handleRoleSearch"
            @update:modelValue="handleRoleSelection"
            inputId="role"
          />
          <label for="role">Role</label>
        </FloatLabel>
        <FloatLabel>
          <AutoComplete
            v-model="selectedCountry"
            optionLabel="name"
            dropdown
            :suggestions="countrySuggestions"
            @complete="handleCountrySearch"
            @update:modelValue="handleCountrySelection"
            inputId="country"
          />
          <label for="country">Country</label>
        </FloatLabel>
        <FloatLabel>
          <Select
            id="sort"
            v-model="sort"
            :options="sortOptions"
            @update:modelValue="handleSortChange"
            optionLabel="name"
            class="min-w-30"
          />
          <label for="sort">Sort</label>
        </FloatLabel>
        <FloatLabel>
          <Select
            id="order"
            v-model="order"
            :options="orderOptions"
            @update:modelValue="handleOrderChange"
            optionLabel="name"
            class="min-w-30"
          />
          <label for="order">Order</label>
        </FloatLabel>
      </div>
      <Button class="min-w-30" label="Clear filters" @click="handleClearFilters" />
    </div>
    <div class="mt-6 hidden lg:block">
      <DataTable :loading="isLoading" :value="users">
        <Column field="id" header="Id"></Column>
        <Column field="firstName" header="Name"></Column>
        <Column field="lastName" header="Last Name"></Column>
        <Column field="email" header="Email"></Column>
        <Column field="role.name" header="Role"></Column>
        <Column field="country.name" header="Country"></Column>
        <Column field="actions" alignFrozen="right" frozen header="Actions">
          <template #body="slotProps">
            <Button
              icon="pi pi-trash"
              variant="outlined"
              rounded
              severity="danger"
              @click="confirmDeleteUser(slotProps.data)"
            />
          </template>
        </Column>
        <template #empty>
          <div class="p-4 text-center text-gray-500">No users found.</div>
        </template>
        <template #footer>
          <Paginator
            :rows="limit"
            :first="first"
            :totalRecords="total"
            :rowsPerPageOptions="[10, 20, 30]"
            @page="handlePageChange"
          ></Paginator>
        </template>
      </DataTable>
    </div>
    <div class="flex flex-wrap justify-center gap-4 lg:hidden mt-4">
      <div v-if="isLoading" class="w-full flex justify-center items-center">
        <ProgressSpinner />
      </div>
      <div v-else-if="users.length > 0" class="flex flex-wrap justify-center gap-4">
        <UserCard
          v-for="user in users"
          :key="user.id"
          :user
          @confirmDeleteUser="confirmDeleteUser(user)"
        />
      </div>
      <div v-else class="p-4 text-center text-gray-500 w-full">No users found.</div>
      <Paginator
        :rows="limit"
        :first="first"
        :totalRecords="total"
        :rowsPerPageOptions="[10, 20, 30]"
        @page="handlePageChange"
      ></Paginator>
    </div>
    <Dialog
      v-model:visible="deleteUserDialog"
      :style="{ width: '450px' }"
      header="Confirm"
      :modal="true"
    >
      <div class="flex items-center gap-4">
        <i class="pi pi-exclamation-triangle !text-3xl" />
        <span v-if="selectedUser"
          >Are you sure you want to delete user
          <b>{{ `${selectedUser.firstName} ${selectedUser.lastName}` }}</b
          >?</span
        >
      </div>
      <template #footer>
        <Button
          label="No"
          icon="pi pi-times"
          text
          @click="cancelDelete"
          severity="secondary"
          variant="text"
        />
        <Button
          label="Yes"
          :disabled="deletingUser"
          :loading="deletingUser"
          icon="pi pi-check"
          @click="deleteUser"
          severity="danger"
        />
      </template>
    </Dialog>
  </div>
</template>

<style scoped>
.users-wrapper {
  max-width: 1200px;
  margin: 0 auto;
}
</style>
