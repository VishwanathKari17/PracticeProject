import * as XLSX from 'xlsx';
import * as path from 'path';

// Helper: detect the best sheet name to use. Prefer 'Login', otherwise try to find a sheet
// that contains the TestCaseId/ID header. Fall back to first sheet.
function detectSheetName(workbook: XLSX.WorkBook, preferred = 'Login'): string {
  if (!workbook || !workbook.SheetNames || workbook.SheetNames.length === 0) return preferred;
  if (workbook.Sheets[preferred]) return preferred;
  if (workbook.SheetNames.length === 1) return workbook.SheetNames[0];

  for (const name of workbook.SheetNames) {
    try {
      const sheet = workbook.Sheets[name];
      const rows = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: '' }) as any[];
      if (!rows || rows.length === 0) continue;
      const headers = (rows[0] as any[]).map((h: any) => String(h).toLowerCase());
      const hasId = headers.some((h: string) => h.includes('testcase') || h === 'id');
      if (hasId) return name;
    } catch (e) {
      // ignore malformed sheet and continue
    }
  }

  // fallback to the first sheet
  return workbook.SheetNames[0];
}

export function excelReader(): any[] {
  const filePath = path.resolve(__dirname, 'testData.xlsx');
  const workbook = XLSX.readFile(filePath);
  const sheetName = detectSheetName(workbook, 'Login');
  const sheet = workbook.Sheets[sheetName];
  return XLSX.utils.sheet_to_json(sheet);
}

/**
 * Returns only the tests that should run.
 * - If process.env.TESTCASE_IDS is set (comma-separated), it will return rows whose TestCaseId/ID matches.
 * - Otherwise it will return all rows.
 */
export function getRunnableTests(): any[] {
  const allRows = excelReader();
  const envIds = process.env.TESTCASE_IDS;
  const envNames = process.env.TESTCASE_NAMES;

  if (envIds && envIds.trim()) {
    const ids = envIds.split(',').map((s) => s.trim());
    const idKey = Object.keys(allRows[0] || {}).find((k) =>
      k.toLowerCase().includes('testcase') || k.toLowerCase() === 'id'
    );
    if (!idKey) return [];
    return allRows.filter((row) => ids.includes(String(row[idKey])));
  }

  if (envNames && envNames.trim()) {
    const names = envNames.split(',').map((s) => s.trim().toLowerCase());
    const nameKey = Object.keys(allRows[0] || {}).find((k) => {
      const lk = k.toLowerCase();
      return lk.includes('testcasename') || (lk.includes('testcase') && !lk.includes('id')) || lk === 'name';
    });
    if (!nameKey) return [];
    return allRows.filter((row) => names.includes(String(row[nameKey]).trim().toLowerCase()));
  }

  // Return all rows when no filter env var is provided
  return allRows;
}

/**
 * Update Result and DurationSeconds columns in the Excel file for a given TestCaseId or ID.
 * Returns true when the update succeeded, false otherwise.
 */
export function updateTestResult(testId: string | number, result: string, durationSeconds: number): boolean {
  const filePath = path.resolve(__dirname, 'testData.xlsx');
  const workbook = XLSX.readFile(filePath);
  const sheetName = detectSheetName(workbook, 'Login');
  const sheet = workbook.Sheets[sheetName] || workbook.Sheets[workbook.SheetNames[0]];
  const data: any[] = XLSX.utils.sheet_to_json(sheet, { defval: '' });

  if (!data || data.length === 0) return false;

  const idKey = Object.keys(data[0]).find((k) => k.toLowerCase().includes('testcase') || k.toLowerCase() === 'id');
  if (!idKey) return false;

  const rowIndex = data.findIndex((r) => String(r[idKey]) === String(testId));
  if (rowIndex === -1) return false;

  // Set or update columns
  data[rowIndex]['Result'] = result;
  data[rowIndex]['DurationSeconds'] = durationSeconds;

  const newSheet = XLSX.utils.json_to_sheet(data, { skipHeader: false });
  workbook.Sheets[sheetName] = newSheet;
  if (!workbook.SheetNames.includes(sheetName) && workbook.SheetNames.length > 0) {
    workbook.SheetNames[0] = sheetName;
  }

  XLSX.writeFile(workbook, filePath);
  return true;
}