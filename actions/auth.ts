'use server';

import { readDB, writeDB } from '@/lib/db';
import bcrypt from 'bcryptjs';
import { revalidatePath } from 'next/cache';

export async function registerUser(formData: any) {
  const users = await readDB('users');

  // Check if user already exists
  if (users.find((u: any) => u.email === formData.email)) {
    return { error: "User already exists" };
  }

  // Securely hash the password
  const hashedPassword = await bcrypt.hash(formData.password, 10);

  const newUser = {
    id: `u-${Math.random().toString(36).substr(2, 9)}`,
    name: formData.name,
    email: formData.email,
    password: hashedPassword,
    role: formData.role || 'staff',
    createdAt: new Date().toISOString()
  };

  await writeDB('users', [...users, newUser]);
  revalidatePath('/admin/users'); // Refresh your user management page
  
  return { success: true };
}