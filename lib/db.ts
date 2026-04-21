// import fs from 'fs/promises';
// import path from 'path';

// const DATA_PATH = path.join(process.cwd(), 'data');

// async function ensureDataFiles() {
//   try {
//     // 1. Create directory only if missing
//    await fs.mkdir(DATA_PATH, { recursive: true });

//     const files = ['patients.json', 'tests.json', 'users.json'];
    
//     for (const file of files) {
//       const filePath = path.join(DATA_PATH, file);
//       console.log(`Checking file: ${filePath}`);
//       // Use stat instead of access for better reliability in Next.js
//       try {
//         const stats = await fs.stat(filePath);
//         // If file exists and is NOT empty, DO NOT TOUCH IT
//         if (stats.size > 0) continue; 
//       } catch (e) {
//         // Only if file is completely missing, create it
//         console.log(`Initializing missing file: ${file}`);
//         await fs.writeFile(filePath, JSON.stringify([], null, 2), 'utf8');
//       }
//     }
//   } catch (error) {
//     console.error("Database initialization error:", error);
//   }
// }
// admin@lab.com and admin123
// export async function readDB(filename: string) {
//   // Only run initialization once per request to avoid overhead
//   await ensureDataFiles(); 
  
//   const filePath = path.join(DATA_PATH, `${filename}.json`);
//   try {
//     const rawData = await fs.readFile(filePath, 'utf8');
//     // Handle empty strings to avoid JSON.parse errors
//     if (!rawData || rawData.trim() === "") return [];
//     return JSON.parse(rawData);
//   } catch (error) {
//     console.error(`Read error on ${filename}:`, error);
//     return [];
//   }
// }

// export async function writeDB(filename: string, data: any) {
//   const filePath = path.join(DATA_PATH, `${filename}.json`);
//   try {
//     // We don't need ensureDataFiles here if readDB was already called
//     await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf8');
//     return { success: true };
//   } catch (error) {
//     return { success: false, error };
//   }
// }



import fs from 'fs/promises';
import path from 'path';

const DATA_PATH = path.join(process.cwd(), 'data');

async function ensureDataFiles() {
  try {
    await fs.mkdir(DATA_PATH, { recursive: true });
    const files = ['patients.json', 'tests.json', 'users.json'];
    
    for (const file of files) {
      const filePath = path.join(DATA_PATH, file);
      try {
        const stats = await fs.stat(filePath);
        if (stats.size > 0) continue; 
      } catch (e) {
        await fs.writeFile(filePath, JSON.stringify([], null, 2), 'utf8');
      }
    }
  } catch (error) {
    console.error("Database initialization error:", error);
  }
}

export async function readDB(filename: string) {
  await ensureDataFiles(); 
  const filePath = path.join(DATA_PATH, `${filename}.json`);
  try {
    const rawData = await fs.readFile(filePath, 'utf8');
    if (!rawData || rawData.trim() === "") return [];
    return JSON.parse(rawData);
  } catch (error) {
    return [];
  }
}

export async function writeDB(filename: string, data: any) {
  const filePath = path.join(DATA_PATH, `${filename}.json`);
  try {
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf8');
    return { success: true };
  } catch (error) {
    return { success: false, error };
  }
}

/** * NEW: GET PATIENT BY ID
 */
export async function getPatientById(id: string) {
  const patients = await readDB('patients');
  
  // Use String() wrapper to normalize both sides
  const patient = patients.find((p: any) => String(p.id) === String(id));
  
  if (!patient) {
    // Log the IDs to your terminal so you can see the mismatch
    console.log("Requested ID:", id);
    console.log("First available ID in DB:", patients[0]?.id);
    throw new Error(`Patient with ID ${id} not found`);
  }
  return patient;
}

/** * NEW: GET RELATED TESTS FOR A PATIENT
 */
export async function getPatientTests(patientId: string) {
  const allTests = await readDB('tests');
  // Filter tests that belong to this specific patientId
  // and sort by date (descending)
  return allTests
    .filter((test: any) => test.patientId === patientId)
    .sort((a: any, b: any) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
}