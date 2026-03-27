export type UserRole = 'admin' | 'viewer';

export async function fetchUser(id: string): Promise<{ name: string; role: UserRole }> {
  const response = await fetch(`/api/users/${id}`);
  const data = (await response.json()) as { name: string; role: UserRole };
  return data;
}

export function getRoleLabel(role: UserRole): string {
  switch (role) {
    case 'admin':
      return 'Administrator';
    case 'viewer':
      return 'Viewer';
  }
}
