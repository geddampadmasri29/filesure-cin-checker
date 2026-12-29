# FileSure CIN Checker
## AI Conversation Export

Share Link:
https://chatgpt.com/share/6b32455f-a89c-83ee-a548-7dbc9d156c37

---

### User
# CIN checker

Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

**Use AI. We expect it.** Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the [Send your work](https://careers.filesure.in/project/send) tab by **Tuesday, 29 December at 11:59 pm India time**.

## The task: build a CIN checker

Every Indian company has a 21-character Corporate Identity Number (CIN), for example L17110MH1973PLC019786. Every LLP has an LLPIN, for example AAA-1234. Build a web page where someone pastes a list of CINs and LLPINs, one per line, and gets back what each one means:

- Valid or not (and if not, exactly what is wrong)
- Company or LLP
- Listed or unlisted
- State
- Year of incorporation
- Company type (public, private, one-person company, government company, …)

Research the CIN format yourself. Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).



**How we assess the project.** AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

- How clear and pleasant it is to use, the first time, with no instructions
- Layout, typography, spacing and colour
- How it looks and works on a phone as well as on a laptop
- What it shows when the input is empty, wrong, or very long

## What to send

1. **Live link to the page.** It must open for anyone, without signing in.
2. **Code repository.** A public GitHub link, with all your code pushed.
3. **Your full AI chats.** Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, **and also save each chat as a Markdown file (.md)** in a folder named **ai-chats** in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
4. **A video where you show us your project,** as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.

**Without the AI chats and the video, the project is not reviewed.**

## The video: show us your project, as you would in a live interview

Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.



We’d like to hear the story of your project:

- **What you built.** Open the page and use it, the way a customer would.
- **How the parts connect.** Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
- **The decisions you made.** What did you choose, and why? What did you decide against?
- **How you steered the AI.** What did you ask for, and where did you have to change its direction?
- **What the AI got wrong.** Show us a real example.
- **How you fixed it.** How did you notice, and what did you do?

**Talk to us, don’t read to us.** In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

**If you read from a script, we can’t take your project forward, because we can’t tell what you understand.**

## The next round: live, with your AI tools

If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

## What we look at

- **Does it work?** We’ll paste in tricky numbers.
- **Is it well designed?** Would a first-time visitor understand it and enjoy it?
- **How do you prompt?** Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
- **Do you understand what you built?** Can you explain it simply?

i have applied for a company. by now u might know what help i need from u. help me to complete this project and submit before deadline

### ChatGPT
Absolutely. I'll help you complete this project from the beginning until submission, just like we did with your previous projects. We won't stop at writing code. We'll make sure you have a **working website, a public GitHub repository, proper AI chat records, and a demo video**.

I've gone through the complete FileSure assignment. One important thing: this is not just a coding test. They are specifically evaluating how you use AI, identify mistakes, verify information and improve the output.

So our goal is to build something that looks like a real FileSure product, not a basic college mini-project.

# **1. Our project plan**

**CIN & LLPIN Checker**

Project selected

[Fonoa | Lookup](https://images.openai.com/static-rsc-4/eV8F9vZcH2e4HXgbbKBcpoBtkkA_oLT0fgjQFYxjfkg4PAamFcKaRetR8fCqtK5QZ18gkfheJqYnD9YSy-4UuQqjWW62go2zRTLCa94NzP7e51BZfDEDMLUdPX7bsmawYegQFsoLKjW22o6CpGQRbHhZrQC_QdSOLctaFTwbcw8?purpose=inline)

[fonoa.com](https://www.fonoa.com/platform/lookup?utm_source=chatgpt.com)

**What our website will do**

1. Accept multiple CINs and LLPINs, one per line.
2. Validate their format.
3. Identify whether each entry is a company or LLP.
4. Extract the state and incorporation year.
5. Identify listed/unlisted status.
6. Identify the company type.
7. Explain exactly why an entry is invalid.
8. Display results in a clean table with summary statistics.
9. Allow users to download results.

**Technology we'll use**

- HTML, CSS and JavaScript
- No paid API or AI subscription required for the website.
- GitHub for source code.
- Vercel or GitHub Pages for free hosting.

### **How we'll approach it**

| Stage | Work                                              |
| ----- | ------------------------------------------------- |
| 1     | Research CIN and LLPIN formats                    |
| 2     | Design website and architecture                   |
| 3     | Build complete validation logic                   |
| 4     | Test normal and tricky inputs                     |
| 5     | Improve UI and mobile responsiveness              |
| 6     | Deploy website                                    |
| 7     | Push code and AI chats to GitHub                  |
| 8     | Prepare your own understanding for the demo video |

# **2. First, understand the CIN format**

This is the most important part because our validation logic must be based on actual rules, not assumptions made by AI.

The Ministry of Corporate Affairs (MCA) describes the CIN as a unique 21-character alphanumeric identifier. Its structure is:

**Example CIN:** `L17110MH1973PLC019786`

## **L**

1

## **17110**

2–6

## **MH**

7–8

## **1973**

9–12

## **PLC**

13–15

## **019786**

16–21

| Characters | Meaning                           |
| ---------- | --------------------------------- |
| 1          | L = Listed, U = Unlisted          |
| 2–6        | Five-digit industry/NIC code      |
| 7–8        | State code                        |
| 9–12       | Incorporation year                |
| 13–15      | Company category                  |
| 16–21      | Six-digit ROC registration number |

Reference: MCA Corporate Data Management metadata and Government of India CIN documentation.&#x20;

mcacdm.nic.in+1



**Important distinction:** Our first version will be a format and structural validator. It can decode information embedded in the identifier, but it cannot prove that the CIN/LLPIN actually exists or is currently active without checking MCA records.

That distinction will make our project more technically honest and reliable.

### **What we discovered about LLPIN**

An LLPIN is different from a CIN.

- Typical format: `AAA-1234`
- First three characters: letters.
- Last four characters: digits.
- It does not encode the state, incorporation year, listing status or company type.

Therefore, our website must show those fields as **"Not encoded in LLPIN"**, rather than making up information. We can accept the number with or without the hyphen and normalize it for display.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://datagalactica.com\&sz=32)

Data Galactica+2



### **Validation rules we'll implement**

| Check                       | Example of an error                 |
| --------------------------- | ----------------------------------- |
| Empty lines                 | Ignore them                         |
| Wrong length                | CIN must have 21 characters         |
| Invalid first character     | Must be L or U                      |
| Invalid industry code       | Must contain five digits            |
| Invalid state               | Unrecognized state code             |
| Invalid year                | Must be a plausible four-digit year |
| Invalid company type        | Unrecognized three-letter code      |
| Invalid registration number | Must contain six digits             |
| Invalid LLPIN               | Must follow the LLPIN pattern       |

We'll also handle lowercase input, spaces, duplicates and large lists.

**One important design decision:** A number passing our format checks will be labelled "Format valid", not "MCA verified". This avoids misleading CAs, lawyers and business owners.

# **3. I've prepared your first working version**

Starter project created

I've created the complete initial website with HTML, CSS and JavaScript.

**filesure-cin-checker**

Complete project source · ZIP file

Ready

Included files:

- `index.html` — website structure
- `styles.css` — professional responsive design
- `app.js` — CIN and LLPIN validation logic
- `README.md` — architecture, rules, sources and test cases
- `ai-chats/` — folder for your actual AI conversation exports

  &#x20;Download project ZIP

I've also checked the JavaScript for syntax errors.

The first version already includes:

- Bulk validation.
- Individual error explanations.
- CIN decoding.
- LLPIN recognition.
- Summary statistics.
- CSV download.
- Mobile-responsive layout.
- Empty input handling.

This is our starting version. We'll test it thoroughly and improve it before publishing.

# **4. Let's get it running on your laptop**

Since you're using Windows 11 and VS Code, follow these steps.

**Step 1. Download and extract**

1. Download the ZIP above.
2. Open your Downloads folder.
3. Right-click the ZIP.
4. Select Extract All.
5. Move the extracted `filesure-cin-checker` folder to your Desktop.

**Step 2. Open in VS Code**

1. Open VS Code.
2. Select File → Open Folder.
3. Select `filesure-cin-checker`.
4. You should see `index.html`, `styles.css` and `app.js`.

**Step 3. Run the website**

The easiest way is to install the VS Code extension called Live Server.

1. Open Extensions in VS Code.
2. Search for Live Server.
3. Install it.
4. Right-click `index.html`.
5. Select Open with Live Server.

Your website should open in your browser.

**Step 4. Test it**

Click Try sample data and then Check identifiers.

Try these separately too:

```plaintext
L17110MH1973PLC019786
U74140DL2020PTC123456
AAA-1234
X74140DL2020PTC123456
U74140XX2020PTC123456
U74140DL2099PTC123456
```

Check whether the results and error messages make sense.

# **5. Our remaining submission requirements**

**Submission tracker**

## **0/8**

Verify CIN and LLPIN validation against reference rules

Test edge cases and fix incorrect AI-generated logic

Polish the website and mobile layout

Create public GitHub repository and push all code

Deploy the website and test the public link

Export actual AI conversations as Markdown into ai-chats

Record a 5-minute project demonstration

Submit all four deliverables to FileSure

**AI chat requirement:** Please don't forget this. FileSure explicitly wants the actual, unedited AI conversations in Markdown. We'll preserve our real conversation using a chat-export extension. We must not recreate the conversation using AI.

# **6. Deadline strategy**

**Tuesday, 29 December 2026 — 11:59 PM IST**

We have roughly one day. I suggest we aim to finish the website, testing and deployment by tomorrow afternoon, leaving enough time for the video and submission.

## **First, let's complete Step 1 together.**

**Have you downloaded and extracted the ZIP, and opened the folder in VS Code?**

Don't rush ahead. We'll work one stage at a time. I'll provide complete replacement code whenever we need changes, explain what we're doing in simple English, and make sure you understand the project well enough to handle their live interview.

I want you to be able to confidently say: **"I built this, I know how it works, and I know why I made these decisions."**&#x20;

### User
there is no need for a separate folder for ai chats. separate link was provided by the company. i just need to copy paste the link of our chat. so lets start the project from scratch step by step

### ChatGPT
Perfect! We don't need a separate `ai-chats` folder if FileSure has provided a separate chat-link submission field. We'll remove that requirement from our project structure. We'll share our actual ChatGPT conversation link when submitting.

Let's restart properly, **from scratch, step by step.** We'll build the project together rather than simply downloading ready-made code.

# **Our project: FileSure CIN Checker**

### **Step 1 — Set up the project in VS Code**

We'll use:

- HTML – website structure
- CSS – website design
- JavaScript – validation and functionality
- GitHub – code repository
- Vercel – free website deployment

No Python, no database, no paid API and no unnecessary complexity.

### **1. Create the project folder**

1. Go to your Desktop.
2. Create a new folder named:

`FileSure_CIN_Checker`

3. Open VS Code.
4. Select **File → Open Folder**.
5. Choose the folder you just created.

### **2. Create three files**

In the VS Code Explorer, create these three files:

**FileSure_CIN_Checker**

`index.html`

`style.css`

`script.js`

Make sure the spelling and extensions are correct.

### **3. Our development approach**

We'll build in this order:

1. Create the website structure.
2. Design the interface.
3. Implement CIN validation.
4. Implement LLPIN validation.
5. Add detailed error messages.
6. Add bulk results and CSV download.
7. Test edge cases.
8. Deploy and submit.

We'll also verify the official identifier rules before finalizing the validation logic. I don't want us to blindly trust the first code generated by AI.

Your first task

**Have you created the folder and all three files in VS Code?**

Reply once you've done that. Then we'll start writing the actual code in `index.html`, with complete copy-paste instructions.
### user
yes, makesure to check the code properly before u send. theres no going back or re doing the code mutliple times
### chatgpt
Good. We'll build this carefully, one step at a time. I’ll check the logic and code for errors before sending each complete file. We’ll also test the important cases before moving to the next stage.

One important point: **our website must not claim that a CIN or LLPIN is officially registered just because its format is correct.** Without connecting to MCA’s live records, we can verify its structure and explain what its characters mean, but we cannot confirm the entity’s actual registration or current status. Being honest about this will make the project more technically sound.

We’ll use the three files you created:

- `index.html` — page structure
- `style.css` — design
- `script.js` — validation and results

I checked the CIN structure against the Ministry of Corporate Affairs’ data documentation. A CIN has 21 characters: listing status, five-digit industry code, state code, incorporation year, company type and six-digit registration number.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://www.mcacdm.nic.in\&sz=32)

mcacdm.nic.in+1

&#x20;MCA also provides a service to look up LLPINs, but our first version will validate their format rather than claim to verify them against MCA records.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://www.mca.gov.in\&sz=32)

Ministry of Corporate Affairs+1



## **Step 1 — Add the HTML**

Open `index.html`, select everything inside it, delete it, and paste this complete code:

```html

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="A simple tool to check the format and decode Indian CIN and LLPIN numbers.">
  <title>FileSure | CIN & LLPIN Checker</title>
  <link rel="stylesheet" href="style.css">
  <script src="script.js" defer></script>
</head>

<body>
  <header class="site-header">
    <a class="brand" href="#" aria-label="FileSure home">
      <span class="brand-mark">F</span>
      <span>FileSure</span>
    </a>
    <span class="header-tag">CIN & LLPIN CHECKER</span>
  </header>

  <main class="main-container">
    <section class="intro">
      <p class="eyebrow">INDIAN BUSINESS IDENTIFICATION</p>
      <h1>Check your CIN & LLPIN numbers.</h1>
      <p class="intro-text">
        Enter one or more identification numbers. We’ll check their format,
        identify errors and explain the information encoded in each number.
      </p>
    </section>

    <section class="checker-card" aria-labelledby="checker-heading">
      <div class="card-heading">
        <div>
          <h2 id="checker-heading">Enter identification numbers</h2>
          <p>Enter one number per line. You can check multiple numbers together.</p>
        </div>
        <span class="input-label">BULK CHECK</span>
      </div>

      <label for="identifier-input">CIN / LLPIN numbers</label>

      <textarea
        id="identifier-input"
        rows="7"
        placeholder="Example:
L17110MH1973PLC019786
AAB-1234"
        spellcheck="false"
        autocomplete="off"
        aria-describedby="input-help"
      ></textarea>

      <div class="input-footer">
        <span id="input-help">Separate each number by pressing Enter.</span>
        <span id="character-count">0 entries</span>
      </div>

      <div class="example-row">
        <span>Not sure how to start?</span>
        <button type="button" id="load-example" class="text-button">
          Load sample numbers
        </button>
      </div>

      <div class="action-row">
        <button type="button" id="check-button" class="primary-button">
          Check numbers
        </button>
        <button type="button" id="clear-button" class="secondary-button">
          Clear
        </button>
      </div>

      <p id="input-error" class="input-error" role="alert"></p>
    </section>

    <section id="results-section" class="results-section" hidden>
      <div class="results-heading">
        <div>
          <p class="eyebrow">VALIDATION REPORT</p>
          <h2>Your results</h2>
          <p id="results-summary"></p>
        </div>

        <button type="button" id="download-button" class="secondary-button">
          Download CSV
        </button>
      </div>

      <div id="results-list" class="results-list" aria-live="polite"></div>
    </section>

    <section class="disclaimer">
      <strong>Please note:</strong>
      This tool checks the structure and format of the entered numbers.
      It does not connect to MCA records or confirm actual registration,
      company existence or current registration status.
    </section>
  </main>

  <footer class="site-footer">
    <p>FileSure CIN & LLPIN Checker</p>
    <p>Built for simple and transparent identification-number checks.</p>
  </footer>
</body>
</html>

```

### **Check before moving on**

1. Press `Ctrl + S` to save.
2. Make sure the file is named exactly `index.html`.
3. Make sure `style.css` and `script.js` are in the **same folder** as `index.html`.
4. Don't worry if the page looks plain right now. We haven't added the design or functionality yet.

**Tell me once you have pasted and saved this HTML.** Then I'll send the complete CSS file. We'll keep the file names and element IDs consistent so we don't have to redo the code later.
### user
done, whats next
### chatgpt
Great! Now let's build the **professional interface**. We'll make it clean, modern and suitable for a company evaluation — not overly decorative.

## **Step 2 — Add the CSS design**

Open `style.css`, delete everything inside it, and paste this complete code:

```css

/* ------------------------------
   1. Global styles
-------------------------------- */

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

:root {
  --primary: #2457d6;
  --primary-dark: #1945b5;
  --background: #f5f7fb;
  --surface: #ffffff;
  --text: #172033;
  --muted: #687386;
  --border: #e1e6ef;
  --success: #16834a;
  --success-bg: #eaf7ef;
  --error: #c03935;
  --error-bg: #fff0ef;
  --warning: #986500;
  --warning-bg: #fff7e5;
}

body {
  font-family: Arial, Helvetica, sans-serif;
  background: var(--background);
  color: var(--text);
  line-height: 1.6;
  min-height: 100vh;
}

/* ------------------------------
   2. Header
-------------------------------- */

.site-header {
  height: 72px;
  padding: 0 8%;
  background: var(--surface);
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: var(--text);
  font-size: 22px;
  font-weight: 700;
}

.brand-mark {
  width: 36px;
  height: 36px;
  display: grid;
  place-items: center;
  background: var(--primary);
  color: white;
  border-radius: 9px;
  font-size: 21px;
}

.header-tag {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.2px;
  color: var(--muted);
}

/* ------------------------------
   3. Main container and intro
-------------------------------- */

.main-container {
  width: min(850px, 88%);
  margin: 65px auto 55px;
}

.intro {
  text-align: center;
  margin-bottom: 35px;
}

.eyebrow {
  color: var(--primary);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.5px;
  margin-bottom: 10px;
}

.intro h1 {
  font-size: clamp(29px, 5vw, 43px);
  line-height: 1.2;
  letter-spacing: -1.2px;
  margin-bottom: 15px;
}

.intro-text {
  max-width: 610px;
  margin: 0 auto;
  color: var(--muted);
  font-size: 15px;
}

/* ------------------------------
   4. Checker card
-------------------------------- */

.checker-card {
  background: var(--surface);
  padding: 32px;
  border: 1px solid var(--border);
  border-radius: 14px;
  box-shadow: 0 8px 28px rgba(27, 45, 85, 0.05);
}

.card-heading {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 15px;
  margin-bottom: 25px;
}

.card-heading h2 {
  font-size: 19px;
  margin-bottom: 5px;
}

.card-heading p {
  color: var(--muted);
  font-size: 13px;
}

.input-label {
  background: #edf2ff;
  color: var(--primary);
  padding: 6px 10px;
  border-radius: 5px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.7px;
  white-space: nowrap;
}

.checker-card label {
  display: block;
  font-size: 13px;
  font-weight: 700;
  margin-bottom: 9px;
}

textarea {
  width: 100%;
  min-height: 155px;
  padding: 16px;
  resize: vertical;
  border: 1px solid var(--border);
  border-radius: 8px;
  outline: none;
  background: #fcfdff;
  color: var(--text);
  font-family: Consolas, "Courier New", monospace;
  font-size: 14px;
  line-height: 1.8;
  transition: border-color 0.2s, box-shadow 0.2s;
}

textarea:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(36, 87, 214, 0.1);
}

textarea::placeholder {
  color: #9aa4b5;
}

.input-footer {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  margin-top: 8px;
  color: var(--muted);
  font-size: 11px;
}

.example-row {
  display: flex;
  align-items: center;
  gap: 5px;
  margin-top: 19px;
  color: var(--muted);
  font-size: 12px;
}

.text-button {
  border: none;
  background: transparent;
  color: var(--primary);
  font-weight: 700;
  cursor: pointer;
  font-size: 12px;
}

.text-button:hover {
  text-decoration: underline;
}

/* ------------------------------
   5. Buttons
-------------------------------- */

.action-row {
  display: flex;
  gap: 12px;
  margin-top: 22px;
}

.primary-button,
.secondary-button {
  min-height: 43px;
  padding: 0 20px;
  border-radius: 7px;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.2s, border-color 0.2s;
}

.primary-button {
  background: var(--primary);
  color: white;
  border: 1px solid var(--primary);
}

.primary-button:hover {
  background: var(--primary-dark);
}

.secondary-button {
  background: white;
  color: var(--text);
  border: 1px solid var(--border);
}

.secondary-button:hover {
  background: #f5f7fb;
  border-color: #bdc7d7;
}

.primary-button:focus-visible,
.secondary-button:focus-visible,
.text-button:focus-visible {
  outline: 3px solid rgba(36, 87, 214, 0.3);
  outline-offset: 3px;
}

.input-error {
  color: var(--error);
  font-size: 12px;
  margin-top: 12px;
}

/* ------------------------------
   6. Results section
-------------------------------- */

.results-section {
  margin-top: 40px;
}

.results-section[hidden] {
  display: none;
}

.results-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
}

.results-heading h2 {
  font-size: 25px;
  margin-bottom: 4px;
}

.results-heading p:not(.eyebrow) {
  color: var(--muted);
  font-size: 13px;
}

.results-list {
  display: grid;
  gap: 15px;
}

.result-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 11px;
  padding: 22px;
  overflow-wrap: anywhere;
}

.result-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 15px;
}

.result-number {
  font-family: Consolas, "Courier New", monospace;
  font-size: 15px;
  font-weight: 700;
  overflow-wrap: anywhere;
}

.status-badge {
  display: inline-block;
  padding: 5px 10px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 700;
}

.status-valid {
  background: var(--success-bg);
  color: var(--success);
}

.status-invalid {
  background: var(--error-bg);
  color: var(--error);
}

.status-warning {
  background: var(--warning-bg);
  color: var(--warning);
}

.result-details {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 15px;
}

.detail-item {
  padding: 11px 12px;
  background: #f8f9fc;
  border-radius: 7px;
}

.detail-label {
  display: block;
  color: var(--muted);
  font-size: 11px;
  margin-bottom: 3px;
}

.detail-value {
  display: block;
  font-size: 13px;
  font-weight: 700;
  overflow-wrap: anywhere;
}

.error-list {
  margin-top: 14px;
  padding: 12px 15px;
  background: var(--error-bg);
  border-radius: 7px;
  color: #9e302b;
  font-size: 12px;
}

.error-list ul {
  padding-left: 18px;
  margin-top: 5px;
}

/* ------------------------------
   7. Disclaimer and footer
-------------------------------- */

.disclaimer {
  margin-top: 25px;
  padding: 17px 19px;
  background: #eef3ff;
  border: 1px solid #dce6ff;
  border-radius: 8px;
  color: #425477;
  font-size: 12px;
}

.disclaimer strong {
  color: #253f79;
}

.site-footer {
  text-align: center;
  padding: 25px 15px;
  border-top: 1px solid var(--border);
  background: var(--surface);
  color: var(--muted);
  font-size: 11px;
}

.site-footer p + p {
  margin-top: 3px;
}

/* ------------------------------
   8. Responsive design
-------------------------------- */

@media (max-width: 600px) {
  .site-header {
    height: 62px;
    padding: 0 6%;
  }

  .brand {
    font-size: 19px;
  }

  .header-tag {
    font-size: 9px;
  }

  .main-container {
    width: 90%;
    margin: 40px auto;
  }

  .intro h1 {
    font-size: 31px;
  }

  .intro-text {
    font-size: 13px;
  }

  .checker-card {
    padding: 21px;
  }

  .card-heading {
    flex-direction: column;
  }

  .action-row {
    flex-direction: column;
  }

  .action-row button {
    width: 100%;
  }

  .results-heading {
    align-items: flex-start;
    flex-direction: column;
  }

  .result-details {
    grid-template-columns: 1fr;
  }

  .result-top {
    align-items: flex-start;
    flex-direction: column;
  }
}

```

## **Step 3 — Save and preview**

1. Press `Ctrl + S`.
2. Go to your project folder.
3. Double-click `index.html` to open it in Chrome.
4. You should see the FileSure heading, input box, sample button and Check Numbers button.

Expected at this stage: The page should look designed, but the buttons won't work yet. That's normal.

**Once the design appears correctly, tell me.** Next we'll build the JavaScript validation engine — the most important part of this assignment. I'll include CIN parsing, LLPIN validation, meaningful error messages, bulk checking and CSV export, with tests for valid and invalid examples.
### user
this appears to be good. lets make it work
### chatgpt
The design is displaying correctly. Now we'll add the actual validation engine.

This is the most important file: it will identify whether an entry looks like a CIN or LLPIN, check its structure, explain errors, decode available information and allow users to download the results as a CSV file.

**A deliberate accuracy decision:** a CIN's five-digit industry code will be checked for its numeric structure, not claimed to be an officially recognised NIC code. Similarly, an LLPIN format match will not be presented as proof of MCA registration.

I verified the CIN character positions and the commonly documented LLPIN pattern. The code below also recognises historical state-code variants and older company-type codes, rather than assuming every older CIN uses today's codes.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://www.mcacdm.nic.in\&sz=32)

mcacdm.nic.in+4



## **Step 3 — Add the JavaScript functionality**

Open `script.js`, delete everything inside it, and paste this **complete code**:

```javascript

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

```

## **Step 4 — Test the website**

1. Save `script.js` using `Ctrl + S`.
2. Return to your Chrome tab.
3. Refresh the page using `Ctrl + R`.
4. Click **Load sample numbers**.
5. Click **Check numbers**.

You should see four results, including valid-format examples and invalid input.

## **Step 5 — Test these cases manually**

After the sample test, try these individual inputs:

| Input                   | Expected result           |
| ----------------------- | ------------------------- |
| `L17110MH1973PLC019786` | Format valid              |
| `U74140DL2020PTC123456` | Format valid              |
| `AAB-1234`              | LLPIN format valid        |
| `AAB1234`               | LLPIN format valid        |
| `X17110MH1973PLC019786` | Invalid listing character |
| `L1711AMH1973PLC019786` | Invalid industry code     |
| `L17110ZZ1973PLC019786` | Unrecognised state code   |
| `L17110MH2099PLC019786` | Invalid future year       |
| `ABC-12`                | Invalid LLPIN format      |

**Important:** "Format valid" means the structure passed our checks. It does not mean the company or LLP has been verified with MCA.

Once you've tested these, send me a screenshot of the results. I'll check the output before we move on to improving the features and preparing the GitHub deployment.

Useful technical references: [MCA CIN structure documentation](https://www.mcacdm.nic.in/docs/metadata.pdf?utm_source=chatgpt.com#page=1) · [Government CIN format and ownership-code reference](https://mospi.gov.in/sites/default/files/asi_results/Instruction-Manual-2023-24.pdf?utm_source=chatgpt.com#page=23) · [CIN state-code and LLPIN format guide](https://learn.cspratik.com/docs/other-resources/state-codes-cin-format/?utm_source=chatgpt.com).
