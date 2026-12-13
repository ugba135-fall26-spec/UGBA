# Handoff: UGBA 135 exam check-in / check-out

This folder holds the professor's exam check-in kit, plus notes on how it is set up for **UGBA 135 (Personal Finance), Fall 2026**.

**Workflow:**
- **Check-in:** a proctor scans the student's Berkeley ID card, then the QR code on the answer sheet. The sheet number is written on the student's roster row.
- **Check-out:** the proctor scans the answer sheet's QR code. That student's **Check-out Time** is filled in.

## 1. What's already done (as of Oct 2026)

| Item | Status |
|---|---|
| Roster Google Sheet | Exists. Roster is on the first tab, **`Sheet1`** |
| Student-ID column | **`SID`**, column **B** |
| Name column | **`Name`** |
| `Code.gs` + `CheckIn.html` pasted into Extensions → Apps Script | Done (bound to the sheet) |
| *Exam Check-in → Set up / check roster* | Done. Added the 8 result columns and the **Check-in Log** and **Not on Roster** tabs |
| Web app deployed | Done. *Execute as: Me*, *Who has access: Anyone within UC Berkeley* |
| Test roster | 1 student: Santiago Labarca, SID 41929998 (replace with the full roster before the exam) |
| USB scanner | Working (types like a keyboard) |

## 2. Fill these in (the person setting up fills these, not Claude)

| Value | Where to find it | Value |
|---|---|---|
| Spreadsheet URL | The browser address bar of the roster sheet | `TODO` |
| Script ID | Apps Script → ⚙ **Project Settings** → *IDs* → Script ID | `TODO` |
| Deployment ID | Apps Script → **Deploy → Manage deployments** → active deployment | `TODO` |
| Web app URL (`/exec`) | Same place → *Web app URL* → Copy | `TODO` |
| `EXAM_NAME` in live Code.gs | Top of Code.gs in Apps Script | `TODO` (default `Midterm`) |
| `EXTRA_STAFF_EMAILS` in live Code.gs | Top of Code.gs in Apps Script | `TODO` |
| Proctors shared as **Editor** on the sheet | Sheet → Share | `TODO` |

Two `/exec` URLs have been used so far. The second was read off a screenshot, so letters such as `l`/`I` may be wrong. Confirm the real one in *Manage deployments*.
- `https://script.google.com/a/macros/berkeley.edu/s/AKfycbwamC2Le51Gvhe_b1m6PZUNZq11cwTc1nCCa_m4hjGvb29r-4aF1pacYFM2mu7PxTN0rg/exec` (first deployment)
- `https://script.google.com/a/macros/berkeley.edu/s/AKfycbyyTjptLCj7lnUAm-MJikgjeZeBrZ9cc2xlaIAYos1qs9vQIzyLRgvewY3OB_ksTkOZzg/exec` (newer, unverified spelling)

Station links: append `?station=1`, `?station=2`, … to the URL. For a check-out-only laptop, append `?station=3&mode=out`.

### Final exam (new sheet: see `FINAL-EXAM-SETUP.md`)
| Value | Value |
|---|---|
| Final spreadsheet URL | `TODO` |
| Final Script ID | `TODO` |
| Final web app URL (`/exec`) | `TODO` |

The midterm values above stay as the archive. Don't reuse the midterm link for the final.

## 3. Files

| File | What it is |
|---|---|
| `apps-script/Code.gs` | Server code: roster lookup, check-in, check-out, undo, log. Settings are at the top |
| `apps-script/Speed.gs` | Optional, recommended: sends the roster to the page once so ID scans and name searches are instant |
| `apps-script/CheckIn.html` | The web page proctors use (file name **must** be `CheckIn`) |
| `apps-script/appsscript.json` | Apps Script manifest. Placeholder; replace it with the live one via `clasp pull` |
| `README.md` | The professor's full instructions (install, scanners, dry run, troubleshooting) |
| `FINAL-EXAM-SETUP.md` | Step-by-step: new sheet + new Apps Script + new link for the final |
| `SYNC-WITH-GOOGLE.md` | How to keep this repo and the live Apps Script project in sync |
| `CLAUDE.md` | Rules for Claude Code sessions working on this folder |
| `PROMPT-FOR-NEW-CLAUDE.md` | Copy-paste prompt to start a new Claude Code session |

Not in this repo yet: the professor's `stamp_answer_sheets.py` (it prints the AS-0001… QR codes on the answer sheets) and `Proctor station card.pdf`. Add them from the professor's folder if needed.

## 4. Problems we already hit, and the fixes

| Symptom | Cause | Fix |
|---|---|---|
| `/exec` page completely blank | The deployment was a snapshot taken before CheckIn.html was saved | Save the file, then **Deploy → Manage deployments → ✏️ → Version: New version → Deploy** (same URL) |
| Page shows JavaScript as plain text | CheckIn.html was copied from TextEdit's *rendered* view, so the tags were lost | Open the file as plain text (`.txt`, or drag it into Chrome), copy everything from `<!DOCTYPE html>` to `</html>`, paste, save, then deploy a new version |
| "This account can't use check-in" | Account isn't an Editor on the sheet | Share the sheet with that person as **Editor** (by name, not "anyone with link"), or add them to `EXTRA_STAFF_EMAILS` and deploy a new version |
| "Sorry, unable to open the file" | Chrome is signed in to several Google accounts | Use Incognito, or a Chrome profile signed in only to berkeley.edu |
| Scans do nothing | No station chosen yet, or the window isn't focused | Click a **Station** button. If a red "Scanning paused" screen appears, click it |

## 5. Before exam day
- [ ] Paste the full roster into `Sheet1` (headers in row 1, `SID` + `Name`) and run *Set up / check roster*. Check the student count.
- [ ] QR codes on the answer sheets read as `AS-0001`… in TextEdit. If your own QR codes use a different format, set `ACCEPT_ANY_SHEET_CODE: true`.
- [ ] Every proctor is an Editor and can open their station link.
- [ ] Do the README's section 6 dry run on every laptop, then *Exam Check-in → Clear ALL check-in data…* (type `CLEAR`).

## 6. Optional: a 0/1 "Checked Out" column
The kit records a **Check-out Time** rather than 1/0. For a 0/1 flag, put this in row 1 of an empty column on the far right of the roster. Change `B` to the SID column and `M` to the Check-out Time column:
```
={"Checked Out (1/0)"; ARRAYFORMULA(IF(B2:B="","",IF(M2:M="",0,1)))}
```
The script ignores this column.

## 7. Changes to the professor's code

**Nov 30, 2026: `CheckIn.html` only. Code.gs is unchanged.**
- **Find by name, then clicking a student sometimes did nothing.** The page picked the student on mouse *release*. A newer search reply often rebuilds the list while the mouse button is held down. When that happens, the browser drops the click and the student never reaches the top of the page.
  - Fix: pick the student on mouse *press*.
  - Search replies that arrive after a pick are now ignored.
- **A name typed into the main scan box** used to be treated as an ID ("not on roster"). In check-out mode it was even recorded as an unknown student. Now it opens Find by name with that text and searches immediately.
- **Check-out:** after finding a student by SID or name, a new **"Check out with AS-…"** button checks them out without scanning the QR.
- The hint text under the scan box now mentions typing a name.

Tested in Chromium against the real Code.gs (Google services mocked). All 12 cases pass:
- typed name, typed SID, Enter, and clicking the tag text;
- accents (jose → José);
- clicking while a search reloads;
- the scanner ID → QR flow;
- check-out by name, SID and sheet number.

**Dec 13, 2026: new look, faster scans, Spanish keyboards, easier check-out.**
- `CheckIn.html` has a new, more colourful design:
  - gradient header with a progress bar, step cards and big friendly banners;
  - confetti on success, and pink/orange in check-out mode.
  - Every element and all the logic from the professor's version are kept.
- **Spanish and other non-US keyboards.** Scanners type as if the laptop had a US keyboard. On a Spanish layout, `AS-0001` arrives as `AS'0001`, and the page treated it as a student ID. Two fixes:
  1. The page now rebuilds fast scanner input from the physical keys, using the "⌨ Scanner fix" switch, which is on by default.
  2. It accepts any separator (`AS-0001`, `AS'0001`, `AS_0001`, `AS 0001`).
  - It always sends the clean code (`AS-0001`) to the server.
- **Check-out from check-in mode.** Scanning a sheet or an ID that is already checked in now offers a **"Check out"** button, instead of a dead end.
- **Speed.** New file `Speed.gs` (`apiRoster`). The page downloads the roster once and refreshes it about every 45 s, so ID lookups and name searches no longer wait for Google: about 0.1 s instead of 2–10 s. Saving is still done and checked on the server. Without `Speed.gs` the page works as before.
- `Code.gs` is unchanged.
- Tested: 18 browser cases against the real Code.gs + Speed.gs (Google mocked), including a simulated Spanish keyboard, plus the fallback without Speed.gs.

**Dec 2026: silent page.** `CheckIn.html` no longer plays sounds (`SOUND = false`). Set it to `true` to bring the beeps back. Feedback is visual only: coloured banner, shake on errors, confetti on success.

### Silencing the Zebra DS2208 scanners
The beep is a setting stored inside each scanner. Change it by scanning programming barcodes from Zebra's **DS2208 Product Reference Guide**, in the *User Preferences* chapter. Get the guide from zebra.com: DS2208 → Support → Manuals.
- **"Do Not Beep After Good Decode"** turns off the beep on every scan.
- Optional: **"Suppress Power-up Beeps"** turns off the beep when you plug it in.
- To undo either one: scan **"Beep After Good Decode"**, or **"Set Defaults"**.

Do this once per scanner. The setting survives unplugging. The green light still confirms each good scan.

**Dec 2026: no "Scanning paused" pop-up.** When the window is not active, the page shows a small "⏸ Click the page to scan" hint and greys out the scan box. Nothing blocks the screen.
