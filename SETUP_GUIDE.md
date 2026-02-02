# BS POWER-TECH SOLUTIONS - Setup Guide

## 1. Google Sheets & Forms Setup
1. Create a new **Google Form**.
2. Add questions in this EXACT order:
   - Name (Short answer)
   - Mobile Number (Short answer)
   - Address (Paragraph)
   - Issue Category (Dropdown: Electrical, Electronics, AMC, Other)
   - Description (Paragraph)
   - Email (Short answer, optional)
3. Go to the "Responses" tab in the Form -> Click the Sheet icon to "Create Spreadsheet".
4. Open the created Google Sheet.
5. Note the **Spreadsheet ID** from the URL.

## 2. Apps Script Setup
1. inside the Google Sheet, go to **Extensions > Apps Script**.
2. Clear the existing code and copy the content from `backend/Code.gs` in this project.
3. Replace `SHEET_ID` with your Spreadsheet ID.
4. Replace `ADMIN_TOKEN` with a secure password (you will use this to log in to the admin panel).
5. **Save** the project.
6. **Set up Trigger**:
   - Click the Clock icon (Triggers) on the left.
   - "Add Trigger".
   - Function: `onFormSubmit`.
   - Event source: `From spreadsheet`.
   - Event type: `On form submit`.
   - Save.
7. **Deploy**:
   - Click "Deploy" > "New deployment".
   - Type: "Web App".
   - Description: "v1".
   - Execute as: "Me".
   - Who has access: **Anyone** (Important for the public site to talk to it).
   - Click "Deploy".
8. **Copy the Web App URL**.
9. Paste this URL into `src/constants.ts` as `APPS_SCRIPT_URL`.

## 3. Frontend Setup
1. Update `src/constants.ts`:
   - `GOOGLE_FORM_EMBED_URL`: Get this from your Form (Send -> <> Embed HTML -> copy the `src` URL).
   - `APPS_SCRIPT_URL`: Your deployed script URL.
2. Run locally:
   ```bash
   npm install
   npm start
   ```

## 4. Admin Access
- Navigate to `/admin`.
- Enter the `ADMIN_TOKEN` you configured in the Apps Script.
- You can now manage complaints and settings.

## 5. Deployment
- Build: `npm run build`
- Deploy the `dist` folder to Firebase Hosting, Vercel, or Netlify.
