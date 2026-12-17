# ResQ AI — Emergency Response Coordination Demo

A student-built, browser-based prototype for the Road Safety Hackathon 2027, Theme 3: Emergency Care.

## What it demonstrates

- A form to submit fictional road-incident reports.
- Transparent rule-based priority suggestions based on the submitted fields.
- An incident dashboard with report details and status updates.
- Simulated response units (not real ambulances).
- A Google Maps search link for the text location.
- CSV export of demo reports.
- Browser-local persistence using `localStorage`.

## Important limitations

This is a demonstration prototype only. It is **not** an emergency service and must not be used in a real emergency.

- It does not call emergency services or dispatch ambulances.
- It does not provide medical advice, diagnosis, or validated triage.
- Priority labels are simple demonstration rules, not an AI model or clinically validated risk score.
- Response units and status updates are fictional simulations.
- Data is stored in the browser that is being used; it is not shared between users or devices.
- There is no login, server database, live GPS, or real-time multi-user synchronisation.

For a real emergency, contact the local emergency number immediately.

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. Submit a fictional report in the **Report an incident** tab.
4. Return to **Overview** to view the report.
5. Use **Details**, **Map search**, and **Update status** to demonstrate the workflow.
6. Use **Export reports CSV** to download sample report data.

No build tools or package installation are required.

## Deploy as a static website with GitHub Pages

1. Create a GitHub repository named `ResQ-AI`.
2. Upload `index.html`, `styles.css`, `app.js`, and this `README.md` to the repository root.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)` folder, then save.
6. Wait for GitHub Pages to publish the site. Copy the published URL and test it in a private/incognito browser window.

GitHub Pages hosts the website files. Each visitor's reports remain in their own browser because this prototype uses local storage.

## Project structure

```text
ResQ-AI/
├── index.html
├── styles.css
├── app.js
├── README.md
└── sample_accidents.csv
```

## Priority suggestion rules

The current demo uses the following transparent rules in `app.js`:

- `unresponsive` → Critical
- `serious` → High
- unknown condition or unknown number affected → Review
- four or more people selected → Review
- otherwise → Standard

These are only interface demonstration rules. They are not medical triage criteria and must not be represented as validated AI.

## Suggested team roles

- Member 1: incident form, sample data, testing and demo narration.
- Member 2: dashboard, visual design, GitHub repository and deployment.
- Both: verify limitations, test the full workflow and prepare the pitch.

## Hackathon submission checklist

- [ ] Confirm with the organisers that a static web application is eligible.
- [ ] Confirm any required repository format and source-code requirements.
- [ ] Add team names and project details to the README.
- [ ] Test the published URL on a second device/browser.
- [ ] Record a short demo using fictional reports.
- [ ] Do not claim real AI, live ambulance dispatch, or emergency-service integration.
