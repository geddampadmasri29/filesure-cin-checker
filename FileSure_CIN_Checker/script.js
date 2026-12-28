
"use strict";

/* ==========================================
   FILESURE - CIN & LLPIN CHECKER
   Format validation and CIN decoding only.
   No live MCA verification is performed.
========================================== */

// 1. Get HTML elements
const input = document.getElementById("identifier-input");
const characterCount = document.getElementById("character-count");
const checkButton = document.getElementById("check-button");
const clearButton = document.getElementById("clear-button");
const loadExampleButton = document.getElementById("load-example");
const inputError = document.getElementById("input-error");
const resultsSection = document.getElementById("results-section");
const resultsList = document.getElementById("results-list");
const resultsSummary = document.getElementById("results-summary");
const downloadButton = document.getElementById("download-button");

// 2. State and company-type reference data

const currentYear = new Date().getFullYear();

const stateCodes = {
  AN: "Andaman and Nicobar Islands",
  AP: "Andhra Pradesh",
  AR: "Arunachal Pradesh",
  AS: "Assam",
  BR: "Bihar",
  CH: "Chandigarh",
  CG: "Chhattisgarh",
  CT: "Chhattisgarh",
  DD: "Daman and Diu",
  DL: "Delhi",
  DN: "Dadra and Nagar Haveli",
  GA: "Goa",
  GJ: "Gujarat",
  HP: "Himachal Pradesh",
  HR: "Haryana",
  JH: "Jharkhand",
  JK: "Jammu and Kashmir",
  KA: "Karnataka",
  KL: "Kerala",
  LA: "Ladakh",
  LD: "Lakshadweep",
  MH: "Maharashtra",
  ML: "Meghalaya",
  MN: "Manipur",
  MP: "Madhya Pradesh",
  MZ: "Mizoram",
  NL: "Nagaland",
  OD: "Odisha",
  OR: "Odisha",
  PB: "Punjab",
  PY: "Puducherry",
  RJ: "Rajasthan",
  SK: "Sikkim",
  TG: "Telangana",
  TN: "Tamil Nadu",
  TS: "Telangana",
  TR: "Tripura",
  UK: "Uttarakhand",
  UT: "Uttarakhand",
  UP: "Uttar Pradesh",
  WB: "West Bengal"
};

const companyTypes = {
  PLC: "Public Limited Company",
  PTC: "Private Limited Company",
  OPC: "One Person Company",
  NPL: "Not-for-profit company (Section 8 / legacy Section 25)",
  GOI: "Union Government Company",
  SGC: "State Government Company",
  FLC: "Public Limited Foreign Company",
  FTC: "Private Limited Foreign Company",
  ULL: "Unlimited Liability Public Company",
  ULT: "Unlimited Liability Private Company",
  GAP: "Guarantee and Association Public Company",
  GAT: "Guarantee and Association Private Company"
};

// The latest results are kept here for CSV export.
let latestResults = [];

// 3. Utility functions

function createElement(tag, className, text) {
  const element = document.createElement(tag);

  if (className) {
    element.className = className;
  }

  if (text !== undefined) {
    element.textContent = text;
  }

  return element;
}

function isDigits(value) {
  return /^[0-9]+$/.test(value);
}

function formatNumber(value) {
  return value.toLocaleString("en-IN");
}

function clearError() {
  inputError.textContent = "";
}

function showError(message) {
  inputError.textContent = message;
}

function hideResults() {
  resultsSection.hidden = true;
  resultsList.replaceChildren();
  latestResults = [];
}

// 4. CIN validation and decoding

function validateCIN(value) {
  const errors = [];
  const warnings = [];

  const cin = value.toUpperCase();

  const result = {
    original: value,
    normalized: cin,
    identifierType: "CIN",
    isValid: false,
    errors,
    warnings,
    listingStatus: "Not available",
    industryCode: "Not available",
    state: "Not available",
    incorporationYear: "Not available",
    companyType: "Not available",
    registrationNumber: "Not available"
  };

  // CIN must contain exactly 21 characters.
  if (cin.length !== 21) {
    errors.push(
      `A CIN must contain exactly 21 characters. Your entry contains ${cin.length} characters.`
    );

    return result;
  }

  // Position 1: Listing status
  const listingCode = cin[0];

  if (listingCode === "L") {
    result.listingStatus = "Listed";
  } else if (listingCode === "U") {
    result.listingStatus = "Unlisted";
  } else {
    errors.push(
      `Invalid listing-status character "${listingCode}". It must be L or U.`
    );
  }

  // Positions 2-6: Five-digit industry code
  const industryCode = cin.slice(1, 6);

  if (!isDigits(industryCode)) {
    errors.push(
      `Invalid industry code "${industryCode}". Characters 2-6 must contain five digits.`
    );
  } else {
    result.industryCode = industryCode;

    warnings.push(
      "The industry code has the correct numeric structure, but has not been checked against an official NIC code list."
    );
  }

  // Positions 7-8: State code
  const stateCode = cin.slice(6, 8);

  if (!/^[A-Z]{2}$/.test(stateCode)) {
    errors.push(
      `Invalid state-code format "${stateCode}". Characters 7-8 must contain two letters.`
    );
  } else if (!stateCodes[stateCode]) {
    errors.push(
      `Unrecognised state or territory code "${stateCode}".`
    );
  } else {
    result.state = `${stateCodes[stateCode]} (${stateCode})`;
  }

  // Positions 9-12: Incorporation year
  const yearCode = cin.slice(8, 12);

  if (!isDigits(yearCode)) {
    errors.push(
      `Invalid incorporation year "${yearCode}". Characters 9-12 must contain four digits.`
    );
  } else {
    const year = Number(yearCode);

    if (year < 1857 || year > currentYear) {
      errors.push(
        `The incorporation year ${yearCode} is outside the accepted range of 1857-${currentYear}.`
      );
    } else {
      result.incorporationYear = yearCode;
    }
  }

  // Positions 13-15: Company type
  const typeCode = cin.slice(12, 15);

  if (!/^[A-Z]{3}$/.test(typeCode)) {
    errors.push(
      `Invalid company-type code "${typeCode}". Characters 13-15 must contain three letters.`
    );
  } else if (companyTypes[typeCode]) {
    result.companyType = `${companyTypes[typeCode]} (${typeCode})`;
  } else {
    result.companyType = `Unrecognised company-type code (${typeCode})`;

    warnings.push(
      `The company-type code "${typeCode}" is not included in this tool's reference list. The code's meaning needs further verification.`
    );
  }

  // Positions 16-21: ROC registration number
  const registrationCode = cin.slice(15, 21);

  if (!isDigits(registrationCode)) {
    errors.push(
      `Invalid ROC registration number "${registrationCode}". The last six characters must be digits.`
    );
  } else if (/^0+$/.test(registrationCode)) {
    errors.push(
      "The ROC registration number cannot be all zeros."
    );
  } else {
    result.registrationNumber = registrationCode;
  }

  result.isValid = errors.length === 0;

  return result;
}

// 5. LLPIN validation

function validateLLPIN(value) {
  const errors = [];
  const warnings = [];

  const upperValue = value.toUpperCase();

  // Accept three letters followed by four digits.
  // The hyphen is optional and is added to the display format.
  const match = upperValue.match(/^([A-Z]{3})-?([0-9]{4})$/);

  const result = {
    original: value,
    normalized: upperValue,
    identifierType: "LLPIN",
    isValid: false,
    errors,
    warnings,
    listingStatus: "Not encoded in LLPIN",
    industryCode: "Not encoded in LLPIN",
    state: "Not encoded in LLPIN",
    incorporationYear: "Not encoded in LLPIN",
    companyType: "Limited Liability Partnership (LLP)",
    registrationNumber: "Not encoded in LLPIN"
  };

  if (!match) {
    errors.push(
      "Invalid LLPIN format. Expected three letters followed by four digits, for example AAB-1234."
    );

    return result;
  }

  result.normalized = `${match[1]}-${match[2]}`;
  result.isValid = true;

  warnings.push(
    "LLPIN format is valid, but this tool does not confirm whether the LLP is registered with MCA."
  );

  return result;
}

// 6. Identify the identifier and validate it

function validateIdentifier(value) {
  const cleaned = value.trim().toUpperCase();

  // A 21-character entry is treated as a CIN.
  if (cleaned.length === 21) {
    return validateCIN(cleaned);
  }

  // An entry resembling the LLPIN pattern is treated as an LLPIN.
  if (
    /^[A-Z]{3}/.test(cleaned) ||
    cleaned.includes("-")
  ) {
    return validateLLPIN(cleaned);
  }

  // Unknown or unsupported input.
  return {
    original: value,
    normalized: cleaned,
    identifierType: "Unknown",
    isValid: false,
    errors: [
      "Unable to identify this number. Enter a 21-character CIN or an LLPIN with three letters followed by four digits (for example, AAB-1234)."
    ],
    warnings: [],
    listingStatus: "Not available",
    industryCode: "Not available",
    state: "Not available",
    incorporationYear: "Not available",
    companyType: "Not available",
    registrationNumber: "Not available"
  };
}

// 7. Display one result card

function addDetail(container, label, value) {
  const item = createElement("div", "detail-item");

  const labelElement = createElement(
    "span",
    "detail-label",
    label
  );

  const valueElement = createElement(
    "span",
    "detail-value",
    value
  );

  item.append(labelElement, valueElement);
  container.appendChild(item);
}

function createResultCard(result, index) {
  const card = createElement("article", "result-card");

  const top = createElement("div", "result-top");

  const number = createElement(
    "span",
    "result-number",
    `${index + 1}. ${result.original}`
  );

  let badgeClass = "status-invalid";
  let badgeText = "Invalid format";

  if (result.isValid && result.warnings.length > 0) {
    badgeClass = "status-warning";
    badgeText = "Format valid · Not verified";
  } else if (result.isValid) {
    badgeClass = "status-valid";
    badgeText = "Format valid";
  }

  const badge = createElement(
    "span",
    `status-badge ${badgeClass}`,
    badgeText
  );

  top.append(number, badge);
  card.appendChild(top);

  const details = createElement("div", "result-details");

  addDetail(details, "Identifier type", result.identifierType);
  addDetail(details, "Listing status", result.listingStatus);
  addDetail(details, "Industry code", result.industryCode);
  addDetail(details, "State", result.state);
  addDetail(details, "Incorporation year", result.incorporationYear);
  addDetail(details, "Company / LLP type", result.companyType);
  addDetail(details, "ROC registration number", result.registrationNumber);

  card.appendChild(details);

  if (result.errors.length > 0) {
    const errorBox = createElement("div", "error-list");

    errorBox.appendChild(
      createElement("strong", "", "Problems found:")
    );

    const list = document.createElement("ul");

    result.errors.forEach((message) => {
      list.appendChild(createElement("li", "", message));
    });

    errorBox.appendChild(list);
    card.appendChild(errorBox);
  }

  if (result.warnings.length > 0) {
    const warningBox = createElement("div", "error-list");
    warningBox.style.background = "var(--warning-bg)";
    warningBox.style.color = "var(--warning)";

    warningBox.appendChild(
      createElement("strong", "", "Important notes:")
    );

    const list = document.createElement("ul");

    result.warnings.forEach((message) => {
      list.appendChild(createElement("li", "", message));
    });

    warningBox.appendChild(list);
    card.appendChild(warningBox);
  }

  return card;
}

// 8. Perform bulk validation

function checkNumbers() {
  clearError();

  const lines = input.value
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  if (lines.length === 0) {
    hideResults();
    showError("Please enter at least one CIN or LLPIN number.");
    input.focus();
    return;
  }

  // Limit bulk input to keep the page responsive.
  if (lines.length > 500) {
    hideResults();
    showError("Please enter no more than 500 numbers at a time.");
    return;
  }

  latestResults = lines.map(validateIdentifier);

  resultsList.replaceChildren();

  latestResults.forEach((result, index) => {
    resultsList.appendChild(
      createResultCard(result, index)
    );
  });

  const total = latestResults.length;
  const valid = latestResults.filter(
    (result) => result.isValid
  ).length;
  const invalid = total - valid;

  resultsSummary.textContent =
    `${formatNumber(total)} entries checked · ` +
    `${formatNumber(valid)} format valid · ` +
    `${formatNumber(invalid)} invalid`;

  resultsSection.hidden = false;

  resultsSection.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

// 9. Update entry count

function updateCount() {
  const entries = input.value
    .split(/\r?\n/)
    .filter((line) => line.trim().length > 0);

  characterCount.textContent =
    `${formatNumber(entries.length)} ${entries.length === 1 ? "entry" : "entries"}`;
}

// 10. Load sample data

function loadExamples() {
  input.value = [
    "L17110MH1973PLC019786",
    "U74140DL2020PTC123456",
    "AAB-1234",
    "INVALID123"
  ].join("\n");

  updateCount();
  clearError();
  hideResults();
}

// 11. Clear input and results

function clearAll() {
  input.value = "";
  updateCount();
  clearError();
  hideResults();
  input.focus();
}

// 12. CSV export helpers

function csvSafe(value) {
  let text = String(value ?? "");

  // Protect spreadsheet users from formula injection.
  if (/^[\s]*[=+\-@]/.test(text)) {
    text = "'" + text;
  }

  return `"${text.replace(/"/g, '""')}"`;
}

function downloadCSV() {
  if (latestResults.length === 0) {
    showError("Check at least one number before downloading results.");
    return;
  }

  const headers = [
    "Original Input",
    "Normalised Number",
    "Identifier Type",
    "Format Valid",
    "Listing Status",
    "Industry Code",
    "State",
    "Incorporation Year",
    "Company or LLP Type",
    "ROC Registration Number",
    "Errors",
    "Warnings",
    "MCA Verified"
  ];

  const rows = latestResults.map((result) => [
    result.original,
    result.normalized,
    result.identifierType,
    result.isValid ? "Yes" : "No",
    result.listingStatus,
    result.industryCode,
    result.state,
    result.incorporationYear,
    result.companyType,
    result.registrationNumber,
    result.errors.join(" | "),
    result.warnings.join(" | "),
    "No"
  ]);

  const csvContent = [
    headers,
    ...rows
  ]
    .map((row) => row.map(csvSafe).join(","))
    .join("\r\n");

  // BOM helps Excel display the CSV correctly.
  const blob = new Blob(
    ["\uFEFF" + csvContent],
    { type: "text/csv;charset=utf-8;" }
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "filesure-validation-results.csv";

  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
}

// 13. Connect buttons and input events

checkButton.addEventListener("click", checkNumbers);
clearButton.addEventListener("click", clearAll);
loadExampleButton.addEventListener("click", loadExamples);
downloadButton.addEventListener("click", downloadCSV);

input.addEventListener("input", () => {
  updateCount();
  clearError();
});

// Initial page setup
updateCount();
