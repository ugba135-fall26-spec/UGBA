# Setting up check-in for the FINAL (new Google Sheet)

The midterm sheet and its `/exec` link stay untouched as the midterm record. The final gets its **own Google Sheet, its own Apps Script and a new link**. An Apps Script project always works on the sheet it's attached to, so you can't just point the old one at a new sheet without changing the professor's code.

Plan for about 20 minutes. You need: the roster, and the two code files from this folder (`apps-script/Code.gs` and `apps-script/CheckIn.html`). Open them as plain text, by dragging them into a Chrome tab. Don't copy from TextEdit.

---

## 1. Create the new sheet. You only make 2 columns.
1. In Chrome, signed in **only** as the course berkeley.edu account, go to **sheets.new**.
2. Rename it at the top left, e.g. **UGBA 135 Final Check-in**.
3. On the **first tab** (Sheet1), type in **row 1**:

   | A | B |
   |---|---|
   | `SID` | `Name` |

   - You can use `First Name` and `Last Name` columns instead of `Name`.
   - Extra columns (Email, Section…) are fine. The script ignores them.
4. Click the column-A letter to select the SID column → **Format → Number → Plain text**. This stops long IDs from turning into `3.03E+09`.
5. Paste the roster from row 2 down, one student per row.

**Don't create anything else.** In step 3, setup adds these automatically:
- 8 columns: Answer Sheet #, Check-in Time, Station, ID Method, Checked In By, Replaced Sheet(s), Check-out Time, Checked Out By.
- 2 tabs: **Check-in Log** and **Not on Roster**.

## 2. Add the Apps Script to the new sheet
1. In the new sheet: **Extensions → Apps Script**. This opens a new, empty project that belongs to this sheet.
2. Click `Code.gs`, press **Cmd+A**, then **Delete**. Paste all of `apps-script/Code.gs`.
3. In the SETTINGS block at the top, change:
   ```js
   EXAM_NAME: 'Final',
   EXTRA_STAFF_EMAILS: ['proctor1@berkeley.edu', 'proctor2@berkeley.edu'],   // or [] if you share the sheet instead
   ```
4. Press **Cmd+S**.
5. Click **+** next to *Files* → **HTML**. Name it exactly **`CheckIn`**, without `.html`.
6. Select all of the new file's starter text and delete it. Paste all of `apps-script/CheckIn.html`.
   - Line 1 must be `<!DOCTYPE html>` and the last line `</html>`.
7. Press **Cmd+S**.
8. Recommended: click **+** next to *Files* → **Script**. Name it **`Speed`** and paste all of `apps-script/Speed.gs`, then save. This makes ID scans and name searches instant.
9. Optional: rename the project at the top left, e.g. *Final check-in*.

## 3. Run setup (this creates the columns and tabs)
1. Go back to the sheet tab and **reload** it.
2. Choose **Exam Check-in → Set up / check roster**.
3. Approve the permissions: **Continue → your account → Advanced → Go to … (unsafe) → Allow**. It's your own script.
4. Run it again if no summary appears. Check:
   - **Students found** = your roster size;
   - ID column = `SID`;
   - Name = `Name`.

## 4. Deploy, which gives you the new link
1. In Apps Script: **Deploy → New deployment**. Click the ⚙ next to *Select type* → **Web app**.
2. Set **Execute as: Me**.
3. Set **Who has access: Anyone within UC Berkeley**.
4. Click **Deploy** and copy the **Web app URL**. It ends in `/exec`. This is the **final's link**.
5. Station links: add `?station=1`, `?station=2`, … For a check-out-only laptop, add `?station=3&mode=out`.
6. **Share the new sheet** (Share button) with every proctor as **Editor**, by name. Sharing is not copied from the midterm sheet.

## 5. Test, then clean up
1. Add 2–3 test rows to the roster (your own SID, for example). Open a station link and click **Station 1**.
2. Try:
   - scanning an ID card, then a QR;
   - typing an SID;
   - typing part of a name and pressing Enter;
   - then **Check-out**: scan the QR, or use the **Check out with AS-…** button.
3. Afterwards: **Exam Check-in → Clear ALL check-in data…** (type `CLEAR`) and delete the test rows.

## 6. Answer sheets
- Stamp the final's answer sheets with the professor's `stamp_answer_sheets.py`. Numbering can start again at AS-0001, because this is a new sheet.
- If you change `--prefix`, set `SHEET_PREFIX` in Code.gs to match.

## Changing the code later
Paste the change and save. Then **Deploy → Manage deployments → ✏️ → Version: New version → Deploy**. The final's link stays the same.
