const { google } = require("googleapis");
const path = require("path");
const fs = require("fs");

const SHEET_ID = process.env.GOOGLE_SHEET_ID;
const SHEET_NAME = process.env.GOOGLE_SHEET_NAME || "Registrations";

const HEADERS = [
  "Timestamp",
  "Team ID",
  "Team Name",
  "Leader Name",
  "Leader Roll No",
  "Leader Email",
  "Leader Gender",
  "Member 2 Name",
  "Member 2 Roll No",
  "Member 2 Gender",
  "Member 3 Name",
  "Member 3 Roll No",
  "Member 3 Gender",
  "Member 4 Name",
  "Member 4 Roll No",
  "Member 4 Gender",
  "Member 5 Name",
  "Member 5 Roll No",
  "Member 5 Gender",
  "PPT/PDF File Name",
  "File URL",
  "Registration Status",
];

let sheets = null;
let drive = null;
let serviceAccountEmail = null;

const getKeyPath = () => path.join(__dirname, "..", "service-account.json");

const loadKey = () => {
  if (process.env.GOOGLE_SERVICE_ACCOUNT_JSON) {
    try {
      return JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_JSON);
    } catch (err) {
      throw new Error("Failed to parse GOOGLE_SERVICE_ACCOUNT_JSON env variable: " + err.message);
    }
  }

  const keyPath = getKeyPath();
  if (!fs.existsSync(keyPath)) {
    throw new Error(
      `service-account.json not found at ${keyPath}\n` +
      "Download it from Google Cloud Console > APIs & Services > Credentials > Service Account > Keys or set GOOGLE_SERVICE_ACCOUNT_JSON environment variable."
    );
  }
  return JSON.parse(fs.readFileSync(keyPath, "utf8"));
};

const getAuth = () => {
  const key = loadKey();
  serviceAccountEmail = key.client_email;
  const auth = new google.auth.GoogleAuth({
    credentials: key,
    scopes: [
      "https://www.googleapis.com/auth/spreadsheets",
      "https://www.googleapis.com/auth/drive",
    ],
  });
  return auth;
};

const getSheets = () => {
  if (!sheets) {
    sheets = google.sheets({ version: "v4", auth: getAuth() });
  }
  return sheets;
};

const getDrive = () => {
  if (!drive) {
    drive = google.drive({ version: "v3", auth: getAuth() });
  }
  return drive;
};

const getServiceAccountEmail = () => {
  if (!serviceAccountEmail) {
    const key = loadKey();
    serviceAccountEmail = key.client_email;
  }
  return serviceAccountEmail;
};

const handleApiError = (err, resource) => {
  if (err.code === 403 || err.message?.includes("PERMISSION_DENIED")) {
    const email = getServiceAccountEmail();
    const isSheets = resource === "sheet";
    const resourceType = isSheets ? "Google Spreadsheet" : "Google Drive folder";
    const resourceId = isSheets ? SHEET_ID : process.env.GOOGLE_DRIVE_FOLDER_ID;

    console.error("\n========================================");
    console.error("  PERMISSION DENIED - SETUP REQUIRED");
    console.error("========================================");
    console.error(`  Service account: ${email}`);
    console.error(`  Missing access to: ${resourceType}`);
    console.error(`  Resource ID: ${resourceId}`);
    console.error("");
    console.error("  Fix: Share the resource with the service");
    console.error("  account email above as Editor.");
    console.error("========================================\n");

    throw new Error(
      `Permission denied: Share the ${resourceType} (ID: ${resourceId}) ` +
      `with ${email} as Editor.`
    );
  }
  throw err;
};

const validateConfig = () => {
  if (!SHEET_ID) {
    throw new Error(
      "GOOGLE_SHEET_ID is not set in .env file.\n" +
      "Open your Google Sheet, copy the ID from the URL (docs.google.com/spreadsheets/d/<THIS_PART>/edit) " +
      "and add it to backend/.env as GOOGLE_SHEET_ID=<your_id>"
    );
  }
};

const validateConnection = async () => {
  console.log("\n--- Google Sheets & Drive Startup Check ---");
  console.log(`  Spreadsheet ID : ${SHEET_ID}`);
  console.log(`  Sheet Name      : ${SHEET_NAME}`);
  console.log(`  Drive Folder ID : ${process.env.GOOGLE_DRIVE_FOLDER_ID || "(not set - files upload to root"}`);
  console.log(`  Service Account : ${getServiceAccountEmail()}`);

  const email = getServiceAccountEmail();

  try {
    const sheetsClient = getSheets();
    const meta = await sheetsClient.spreadsheets.get({
      spreadsheetId: SHEET_ID,
      fields: "spreadsheetId,properties.title",
    });
    console.log(`  Sheet Title     : ${meta.data.properties.title}`);
    console.log("  Sheets API      : OK (read access confirmed)");
  } catch (err) {
    if (err.code === 403 || err.message?.includes("PERMISSION_DENIED")) {
      console.error("\n  Sheets API      : FAILED - NO ACCESS");
      console.error("");
      console.error("  ========================================");
      console.error("  ACTION REQUIRED:");
      console.error("  ========================================");
      console.error(`  1. Open your Google Sheet`);
      console.error(`  2. Click Share`);
      console.error(`  3. Add: ${email}`);
      console.error(`  4. Set permission to: Editor`);
      console.error(`  5. Click Send`);
      console.error("  ========================================\n");
      throw new Error(
        `Google Sheets permission denied. Share the spreadsheet with ${email} as Editor.`
      );
    }
    if (err.code === 404 || err.message?.includes("not found")) {
      console.error("\n  Sheets API      : FAILED - SPREADSHEET NOT FOUND");
      console.error(`  The spreadsheet with ID "${SHEET_ID}" does not exist.`);
      console.error("  Check GOOGLE_SHEET_ID in your .env file.\n");
      throw new Error(
        `Google Spreadsheet not found (ID: ${SHEET_ID}). Check GOOGLE_SHEET_ID in .env.`
      );
    }
    console.error("  Sheets API      : FAILED -", err.message);
    throw err;
  }

  const folderId = process.env.GOOGLE_DRIVE_FOLDER_ID;
  if (folderId) {
    try {
      const driveClient = getDrive();
      const folder = await driveClient.files.get({
        fileId: folderId,
        fields: "id, name",
        supportsAllDrives: true,
      });
      console.log(`  Drive Folder    : ${folder.data.name}`);
      console.log("  Drive API       : OK (access confirmed)");
    } catch (err) {
      if (err.code === 403 || err.message?.includes("PERMISSION_DENIED")) {
        console.error("\n  Drive API       : FAILED - NO ACCESS");
        console.error("");
        console.error("  ========================================");
        console.error("  ACTION REQUIRED:");
        console.error("  ========================================");
        console.error(`  1. Open Google Drive and find the folder`);
        console.error(`  2. Right-click > Share`);
        console.error(`  3. Add: ${email}`);
        console.error(`  4. Set permission to: Editor`);
        console.error(`  5. Click Send`);
        console.error("  ========================================\n");
        throw new Error(
          `Google Drive permission denied. Share the folder with ${email} as Editor.`
        );
      }
      if (err.code === 404) {
        console.error("\n  Drive API       : FAILED - FOLDER NOT FOUND");
        console.error(`  The folder with ID "${folderId}" does not exist.`);
        console.error("  Check GOOGLE_DRIVE_FOLDER_ID in your .env file.\n");
        throw new Error(
          `Google Drive folder not found (ID: ${folderId}). Check GOOGLE_DRIVE_FOLDER_ID in .env.`
        );
      }
      console.error("  Drive API       : FAILED -", err.message);
      throw err;
    }
  } else {
    console.log("  Drive Folder    : (not configured - uploads to root Drive)");
    console.log("  Drive API       : SKIPPED (set GOOGLE_DRIVE_FOLDER_ID in .env)");
  }

  console.log("  -----------------------------------------");
  console.log("  All checks passed. Ready to accept registrations.\n");
};

const buildRow = (data) => {
  const members = data.members || [];
  const get = (i) => (members[i] ? members[i].name || "" : "");
  const getRoll = (i) => (members[i] ? members[i].roll || "" : "");
  const getGender = (i) => (members[i] ? members[i].gender || "" : "");

  return [
    data.timestamp || new Date().toISOString(),
    data.teamId || "",
    data.teamName || "",
    data.leaderName || "",
    data.leaderRoll || "",
    data.leaderEmail || "",
    data.leaderGender || "",
    get(0),
    getRoll(0),
    getGender(0),
    get(1),
    getRoll(1),
    getGender(1),
    get(2),
    getRoll(2),
    getGender(2),
    get(3),
    getRoll(3),
    getGender(3),
    data.fileName || "",
    data.fileUrl || "",
    data.status || "Registered",
  ];
};

const appendRow = async (data) => {
  validateConfig();
  const values = [buildRow(data)];

  try {
    await getSheets().spreadsheets.values.append({
      spreadsheetId: SHEET_ID,
      range: `${SHEET_NAME}!A:V`,
      valueInputOption: "USER_ENTERED",
      insertDataOption: "INSERT_ROWS",
      requestBody: { values },
    });
  } catch (err) {
    handleApiError(err, "sheet");
  }
};

const findRowIndex = async (predicate) => {
  validateConfig();
  let res;
  try {
    res = await getSheets().spreadsheets.values.get({
      spreadsheetId: SHEET_ID,
      range: `${SHEET_NAME}!A:V`,
    });
  } catch (err) {
    handleApiError(err, "sheet");
  }

  const rows = res.data.values || [];
  for (let i = 1; i < rows.length; i++) {
    if (predicate(rows[i], i)) {
      return { row: rows[i], rowIndex: i + 1 };
    }
  }
  return null;
};

const updateRow = async (rowIndex, data) => {
  validateConfig();
  const range = `${SHEET_NAME}!A${rowIndex}:V${rowIndex}`;

  let existing;
  try {
    existing = await getSheets().spreadsheets.values.get({
      spreadsheetId: SHEET_ID,
      range,
    });
  } catch (err) {
    handleApiError(err, "sheet");
  }

  const current = existing.data.values?.[0] || new Array(22).fill("");
  const updated = [...current];

  if (data.fileName !== undefined) updated[19] = data.fileName;
  if (data.fileUrl !== undefined) updated[20] = data.fileUrl;
  if (data.status !== undefined) updated[21] = data.status;

  try {
    await getSheets().spreadsheets.values.update({
      spreadsheetId: SHEET_ID,
      range,
      valueInputOption: "USER_ENTERED",
      requestBody: { values: [updated] },
    });
  } catch (err) {
    handleApiError(err, "sheet");
  }
};

const readAllRows = async () => {
  validateConfig();
  try {
    const res = await getSheets().spreadsheets.values.get({
      spreadsheetId: SHEET_ID,
      range: `${SHEET_NAME}!A:V`,
    });

    const rows = res.data.values || [];
    if (rows.length === 0) return [];

    const headers = rows[0];
    return rows.slice(1).map((row) => {
      const obj = {};
      headers.forEach((h, i) => { obj[h] = row[i] || ""; });
      return obj;
    });
  } catch (err) {
    if (err.code === 403 || err.message?.includes("PERMISSION_DENIED")) {
      handleApiError(err, "sheet");
    }
    if (err.code === 404) {
      console.error(`Spreadsheet not found (ID: ${SHEET_ID}). Check GOOGLE_SHEET_ID in .env.`);
      return [];
    }
    console.error("Google Sheets read error:", err.message);
    return [];
  }
};

module.exports = {
  appendRow,
  readAllRows,
  updateRow,
  findRowIndex,
  HEADERS,
  getDrive,
  buildRow,
  validateConnection,
  getServiceAccountEmail,
  validateConfig,
};
