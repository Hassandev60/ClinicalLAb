'use server';

import { readDB, writeDB } from '@/lib/db';
import { revalidatePath } from 'next/cache';
import { v4 as uuidv4 } from 'uuid';

/**
 * CREATE: Adds a new patient to patients.json
 */
export async function addPatient(formData: FormData) {
  try {
    const name = formData.get('name') as string;
    const age = formData.get('age') as string;
    const phone = formData.get('phone') as string;
    const email = formData.get('email') as string || null; // Handle empty email

    const patients = await readDB('patients');
    
    const newPatient = {
      id: `p-${uuidv4().slice(0, 8)}`,
      name,
      age,
      phone,
      email,
      createdAt: new Date().toISOString(),
    };

    patients.push(newPatient);
    await writeDB('patients', patients);

    revalidatePath('/patients');
    revalidatePath('/'); 
    return { success: true };
  } catch (error) {
    console.error("Failed to add patient:", error);
    return { success: false, error: "Database Write Error" };
  }
}

/**
 * DELETE: Removes a patient by ID
 */
export async function deletePatient(id: string) {
  try {
    const patients = await readDB('patients');
    const filtered = patients.filter((p: any) => p.id !== id);
    
    await writeDB('patients', filtered);
    
    revalidatePath('/patients');
    return { success: true };
  } catch (error) {
    return { success: false, error: "Delete operation failed" };
  }
}

/**
 * UPDATE: Edits existing patient details
 */
export async function updatePatient(id: string, formData: FormData) {
  try {
    const patients = await readDB('patients');
    const index = patients.findIndex((p: any) => p.id === id);
    
    if (index !== -1) {
      patients[index] = {
        ...patients[index],
        name: formData.get('name') as string,
        age: formData.get('age') as string,
        phone: formData.get('phone') as string,
        email: formData.get('email') as string || null,
      };
      
      await writeDB('patients', patients);
      revalidatePath('/patients');
      return { success: true };
    }
    return { success: false, error: "Patient not found" };
  } catch (error) {
    return { success: false, error: "Update failed" };
  }
}
