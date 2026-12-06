# Gradewell SIS Export (Chrome extension)

Sends a Google Classroom course's assignments and grades to Gradewell's **SIS Sync** page.
Scores come across as Gradewell score text: `18T` (18, Turned In), `90LT` (Late, Turned In), `M` (Missing).

## Setup (one time)
1. Go to <https://console.cloud.google.com/>, create a project, and enable the **Google Classroom API**.
2. Set up the **OAuth consent screen** (External, add yourself as a test user).
3. In Chrome open `chrome://extensions`, turn on **Developer mode**, click **Load unpacked**, and pick this `extension` folder. Copy the extension **ID**.
4. In Cloud Console → Credentials → **Create OAuth client ID** → type **Chrome extension**, paste the extension ID.
5. Put the client ID in `manifest.json` (`oauth2.client_id`), then press the reload button on the extension card.

## Use
1. Open Gradewell, log in as a teacher, and pick the class to import into.
2. Click the extension, **Sign in with Google**, choose the course, and press **Send to Gradewell**.
3. Review the preview on the SIS Sync page and press **Import**.

No Cloud project? Use **Download CSV** here, or Classroom's own *Download these grades as CSV*, and upload the file on the SIS Sync page.

If you host Gradewell somewhere other than `minidiamonddev.github.io/Gradewell`, add that address to `content_scripts.matches` in `manifest.json` and to the Gradewell address box in the popup.
