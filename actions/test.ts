'use server';

import { readDB, writeDB } from '../lib/db';
import { revalidatePath } from 'next/cache';

/**
 * Adds multiple tests to a specific patient
 */
export async function addMultipleTests(patientId: string, tests: any[]) {
  const allTests = await readDB('tests') || [];
  
  const newTests = tests.map(test => ({
    id: `t-${Math.random().toString(36).substring(2, 11)}`,
    patientId,
    testType: test.testType,
    result: test.result || 'Pending',
    status: test.status || 'Pending',
    completed: test.status === 'Completed',
    createdAt: new Date().toISOString(),
  }));

  const updatedTests = [...allTests, ...newTests];
  await writeDB('tests', updatedTests);
  
  // Refresh the specific patient page and the global reports
  revalidatePath(`/patients/${patientId}`);
  revalidatePath('/reports');
  
  return { success: true, count: newTests.length };
}

/**
 * Updates the result and status of an existing test
 */
export async function updateTestResult(testId: string, result: string, status: string) {
  const allTests = await readDB('tests') || [];
  let targetPatientId = '';

  const updatedTests = allTests.map((test: any) => {
    if (test.id === testId) {
      targetPatientId = test.patientId; // Capture ID to refresh their page
      return { 
        ...test, 
        result, 
        status, 
        completed: status === 'Completed',
        updatedAt: new Date().toISOString() 
      };
    }
    return test;
  });

  await writeDB('tests', updatedTests);

  // Refresh relevant pages
  revalidatePath('/reports');
  if (targetPatientId) {
    revalidatePath(`/patients/${targetPatientId}`);
  }

  return { success: true };
}