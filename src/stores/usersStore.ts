import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { useApi } from '../composables/useApi';
import type { User } from '../types/user';
import { extractList, getApiErrorMessage } from '../utils/apiHelpers';


export const useUsersStore = defineStore('users', () => {
  const { $authFetch, resolveMediaUrl } = useApi();
  const users = ref<User[]>([]);
  const isLoading = ref<boolean>(false);
  const error = ref<string | null>(null);
  const totalCount = ref<number>(0);

  const fetchUsers = async () => {
    isLoading.value = true;
    error.value = null;
    try {
      const response = await $authFetch<any>('/users');


      const usersList = extractList(response);
      users.value = usersList.map((u: any) => ({
        ...u,
        avatar: resolveMediaUrl(u.avatar || u.avatarUrl || u.profileImage),
        joinedDate: u.joinedDate || u.createdAt || u.created_at || '',
        role: (u.role || 'user').toLowerCase(),
        status: (u.status || 'active').toLowerCase()
      }));
      totalCount.value =
        response?.data?.count ??
        response?.data?.total ??
        response?.count ??
        response?.total ??
        usersList.length;
    } catch (err) {
      error.value = getApiErrorMessage(err, 'Unable to load users. Please try again.');
      console.error('Fetch Users Error:', err);
    } finally {
      isLoading.value = false;
    }
  };

  const getPaginatedUsers = (page: number, limit: number) => {
    const start = (page - 1) * limit;
    return users.value.slice(start, start + limit);
  };

  const updateUser = async (id: string, updates: Partial<User>) => {
    isLoading.value = true;
    error.value = null;
    try {
      // If updating role, use the specific /role endpoint
      if (updates.role) {
        await $authFetch(`/users/${id}/role`, {
          method: 'PATCH',
          body: { role: updates.role.toUpperCase() }
        });
      }
      
      if (updates.status) {
        await $authFetch(`/users/${id}/status`, {
          method: 'PATCH',
          body: { status: updates.status.toUpperCase() }
        });
      }
      // Update local state
      const userIndex = users.value.findIndex(u => u.id === id);
      const user = users.value[userIndex];
      if (user) {
        Object.assign(user, updates);
      }
      return true;
    } catch (err) {
      error.value = getApiErrorMessage(err, 'Could not update this user. Please try again.');
      return false;
    } finally {
      isLoading.value = false;
    }
  };

  return {
    users,
    isLoading,
    error,
    totalCount,
    fetchUsers,
    getPaginatedUsers,
    updateUser
  };
});

export const getUserById = (id: string) => {
  const store = useUsersStore();
  return computed(() => store.users.find(u => u.id === id) || null);
};
