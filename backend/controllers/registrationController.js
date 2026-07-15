const { appendRow, readAllRows, updateRow, findRowIndex } = require("../utils/googleSheet");

let teamCounter = 0;

const initCounter = async () => {
  try {
    const rows = await readAllRows();
    let max = 0;
    rows.forEach((row) => {
      const id = row["Team ID"] || "";
      const match = id.match(/^HZ(\d+)$/);
      if (match) {
        const num = parseInt(match[1], 10);
        if (num > max) max = num;
      }
    });
    teamCounter = max;
  } catch {
    teamCounter = 0;
  }
};

initCounter();

const generateTeamId = () => {
  teamCounter++;
  return "HZ" + String(teamCounter).padStart(3, "0");
};

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

const checkExisting = async (req, res) => {
  try {
    const { email, leaderRoll } = req.body;

    if (!email && !leaderRoll) {
      return res.status(400).json({ success: false, message: "Email or roll number required" });
    }

    const rows = await readAllRows();

    const existing = rows.find((row) => {
      const emailMatch = email && row["Leader Email"] === email.toLowerCase();
      const rollMatch = leaderRoll && row["Leader Roll No"] === leaderRoll.toUpperCase();
      return emailMatch || rollMatch;
    });

    if (existing) {
      return res.json({ exists: true, message: "This team has already been registered." });
    }

    res.json({ exists: false });
  } catch (error) {
    console.error("Check error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

const createRegistration = async (req, res) => {
  try {
    const { teamName, leader, members } = req.body;

    if (!teamName || !leader) {
      return res.status(400).json({ success: false, message: "Team name and leader are required" });
    }

    if (!leader.name?.trim()) {
      return res.status(400).json({ success: false, message: "Leader name is required" });
    }
    if (!leader.roll?.trim()) {
      return res.status(400).json({ success: false, message: "Leader roll number is required" });
    }
    if (!leader.email?.trim()) {
      return res.status(400).json({ success: false, message: "Leader email is required" });
    }
    if (!EMAIL_REGEX.test(leader.email)) {
      return res.status(400).json({ success: false, message: "Invalid email format" });
    }

    const totalMembers = 1 + (members?.length || 0);
    if (totalMembers > 5) {
      return res.status(400).json({ success: false, message: "Maximum 5 members including leader" });
    }

    const rows = await readAllRows();

    const existingTeam = rows.find((row) => row["Team Name"] === teamName);
    if (existingTeam) {
      return res.status(400).json({ success: false, message: "Team name already taken" });
    }

    const existingEmail = rows.find((row) => row["Leader Email"] === leader.email?.toLowerCase());
    if (existingEmail) {
      return res.status(400).json({ success: false, message: "This team has already been registered." });
    }

    const existingRoll = rows.find((row) => row["Leader Roll No"] === leader.roll?.toUpperCase());
    if (existingRoll) {
      return res.status(400).json({ success: false, message: "This team has already been registered." });
    }

    const validMembers = (members || []).filter((m) => m.name?.trim());
    const allRolls = [leader.roll, ...validMembers.map((m) => m.roll)].filter(Boolean).map((r) => r.trim().toUpperCase());
    const rollSet = new Set(allRolls);
    if (rollSet.size < allRolls.length) {
      return res.status(400).json({ success: false, message: "Duplicate roll numbers not allowed within the team" });
    }

    const teamId = generateTeamId();

    await appendRow({
      timestamp: new Date().toISOString(),
      teamId,
      teamName,
      leaderName: leader.name.trim(),
      leaderRoll: leader.roll.trim().toUpperCase(),
      leaderEmail: leader.email.trim().toLowerCase(),
      leaderGender: leader.gender || "",
      members: validMembers,
      status: "Registered",
    });

    res.status(201).json({ success: true, teamId });
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateFileDetails = async (req, res) => {
  try {
    const { teamId, email, fileName, fileUrl } = req.body;

    if (!teamId && !email) {
      return res.status(400).json({ success: false, message: "Team ID or email required" });
    }

    const result = await findRowIndex((row) => {
      if (teamId && row[1] === teamId) return true;
      if (email && row[5] === email.toLowerCase()) return true;
      return false;
    });

    if (!result) {
      return res.status(404).json({ success: false, message: "Registration not found" });
    }

    await updateRow(result.rowIndex, {
      fileName: fileName || "",
      fileUrl: fileUrl || "",
      status: "Uploaded",
    });

    res.json({ success: true, message: "File details updated" });
  } catch (error) {
    console.error("Update error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

const getRegistrations = async (req, res) => {
  try {
    const rows = await readAllRows();
    res.json({ success: true, data: rows, pagination: { total: rows.length, page: 1, limit: rows.length } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getRegistrationById = async (req, res) => {
  try {
    const rows = await readAllRows();
    const registration = rows.find((row) => row["Team ID"] === req.params.id);
    if (!registration) {
      return res.status(404).json({ success: false, message: "Registration not found" });
    }
    res.json({ success: true, data: registration });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { checkExisting, createRegistration, updateFileDetails, getRegistrations, getRegistrationById };
