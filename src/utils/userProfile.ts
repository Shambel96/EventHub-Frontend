export const profileRoleLabels = {
  ADMIN: 'Administrator',
  OWNER: 'Owner',
  USER: 'Member',
}

export function getProfileInitials(name?: string) {
  return (name ?? '').trim().split(/\s+/).slice(0, 2)
    .map((word) => Array.from(word)[0] || '').join('').toUpperCase()
}
