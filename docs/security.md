# Security and privacy

## What is public

- This repository and the built app are public. The Firebase web config in
  `cloud/firebase-config.json` is public by design: it only identifies the project. Access is
  controlled by the Firestore rules below.
- The admin email appears in `cloud/cloud_ui.html` (`ADMIN_EMAILS`) and in the rules. The two
  must match.

## What is not public

- **Student progress**: each student can read and write only their own `users/{uid}` document.
- **Dr. HALO-N's recordings**: only signed-in students can read them, from `stats/halon-*`. They
  are uploaded through the admin panel and must never be committed to this repository.
- **Sessions with the author** (long recordings in Dengar): the files are in the private repository
  `falsafah-200-audio` and served by `falsafah200-audio.vercel.app`. Anyone with a file's address can play it. The site
  asks search engines not to list it (`X-Robots-Tag: noindex`). Agreed with the owner of the app on 31 Dec 2026. Do not put a
  recording there that must stay private to students.
- **Opinions (Pandangan)**: only the writer and the admin can read an opinion until the admin
  publishes it. Published opinions show the writer's full name to all signed-in students.
- **PINs**: stored only by Firebase Auth as the account password. The app never saves them.

## Firestore rules

Project `falsafah-200-test`. The same text is in `cloud/firestore.rules`, ready to paste into
Firebase console > Firestore Database > Rules:

```text
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function isAdmin() {
      return request.auth != null
        && request.auth.token.email == 'afiqmonsieur@gmail.com'
        && request.auth.token.email_verified == true;
    }
    match /users/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
      allow read: if isAdmin();
    }
    match /usernames/{name} {
      allow get: if true;
      allow list, update, delete: if false;
      allow create: if request.auth != null
        && name.matches('^[a-z0-9_.]{3,20}$')
        && request.resource.data.keys().hasOnly(['uid', 'email'])
        && request.resource.data.uid == request.auth.uid
        && request.resource.data.email == request.auth.token.email;
    }
    match /stats/{doc} {
      allow read: if request.auth != null;
      allow write: if isAdmin();
    }
    match /pandangan/{pid} {
      function validNew() {
        let d = request.resource.data;
        let prof = get(/databases/$(database)/documents/users/$(request.auth.uid)).data.profile;
        return d.keys().hasOnly(['uid', 'name', 'username', 'title', 'ids', 'text', 'status', 'deleted', 'createdAt'])
          && d.uid == request.auth.uid
          && d.name == prof.name && d.username == prof.username
          && d.status == 'baru' && d.deleted == false && d.createdAt == request.time
          && d.title is string && d.title.size() >= 1 && d.title.size() <= 80
          && d.text is string && d.text.size() >= 30 && d.text.size() <= 1500
          && d.ids is list && d.ids.size() >= 1 && d.ids.size() <= 5;
      }
      allow create: if request.auth != null && validNew();
      allow read: if request.auth != null
        && (resource.data.uid == request.auth.uid || resource.data.status == 'terbit' || isAdmin());
      allow update: if isAdmin()
        || (request.auth != null && resource.data.uid == request.auth.uid
            && request.resource.data.diff(resource.data).affectedKeys().hasOnly(['deleted', 'deletedAt'])
            && request.resource.data.deleted == true);
      allow delete: if false;
    }
  }
}
```

`pandangan` (student opinions): a student can create one only under their own account, with the
name and username copied from their profile, so no one can post under another name. Students read
their own and the published ones; only the admin publishes. A student's delete only sets
`deleted: true`, so the admin still sees it. Nothing is ever removed from the database.

`usernames` allows a single `get` without signing in, because the login screen needs the email
behind a username. Listing the collection is blocked, so usernames cannot be enumerated.

## Admin role

The account registered with the admin email, after verifying it, gets **Papan pentadbir** in the
account sheet. It lists every student's progress, publishes the weekly class list, and uploads
recordings. To change the admin, change the email in both `ADMIN_EMAILS` and the rules.

## Third parties

| Service                     | Receives                                                |
| --------------------------- | ------------------------------------------------------- |
| Firebase (Google)           | Account email, username, name and study progress        |
| Quran.com                   | Requests for verse words and audio (no student data)    |
| Google Fonts                | Font requests                                           |
| Vercel                      | Standard web request logs, also for the session recordings |

The app has no analytics or tracking and does not use the microphone. The sea page (Falsafah 66 and 105) and
the tree page (106) read the phone's tilt while they are open, and so do the waves at the top while they are on the screen, only to move the picture. Nothing from the sensor is saved or sent.

## Rules for contributors

- Never commit secrets, service-account keys, recordings or real student data.
- Use demo accounts and demo progress in screenshots and videos.
- The share card and share text never include the Catitan.
