# Qalib student review guide

## Reviewer information

| Item | Value |
| --- | --- |
| Application | Qalib Entrepreneurial Quotient and Profiling System |
| Frontend URL | Use the deployed Qalib URL supplied by the project owner |
| Student login | `/login` |
| Student registration | `/user-register` |
| API | `https://qalib.cloud/api` |
| Review role | Student |

## Student profile photo

<div style="width: 240px; height: 160px; background: #000; color: #fff; display: flex; align-items: center; justify-content: center; text-align: center;">
  PHOTO PLACEHOLDER
</div>

**Photo to add later:** replace this black placeholder with a neutral,
consent-approved student profile image. Do not use a real student's photograph
without permission. The student can also upload a profile photo from the
profile page during review.

## Demo account status

No live demo account was created in this repository change. Account creation
requires a real mailbox and writes data to the live Qalib API. Do not put a
password, access token, or private mailbox details in this file or in source
control.

### Provision a student demo account

Use a dedicated test mailbox controlled by the project owner:

1. Open the deployed Qalib application.
2. Select **Start**, then select **Create one now**, or open `/user-register`.
3. Enter a clearly non-production name such as `Qalib Student Reviewer`.
4. Enter the dedicated demo mailbox.
5. Set and confirm a strong temporary password. Store it in the project
   owner's password manager, not in this repository.
6. Complete the required cohort and demographic questions. Select **Student**
   for employment status and use clearly synthetic review data.
7. Complete the behavior questions and submit **Create Account**.
8. Confirm that registration succeeds and that a token is stored for the
   session. If registration fails, record the visible error and stop; do not
   retry repeatedly against the live API.
9. Sign out, return to `/login`, and verify that the new credentials can sign
   in.
10. Record the mailbox owner and password location outside the repository so
    the reviewer can receive them securely.

## Step-by-step student review

### 1. Open the public landing page

1. Open the deployed application at its project URL.
2. Confirm the Qalib logo, title, description, four introductory steps, and
   **Start** button are visible.
3. Select **Start**. A signed-out visitor should be sent to `/login`.

### 2. Sign in

1. Use the provisioned student demo credentials.
2. Confirm the password visibility control works without changing the value.
3. Select **Sign In**.
4. Confirm a success message appears and the application opens `/dashboard`.
5. Confirm the top navigation shows the Qalib logo, search field, profile menu,
   and logout action.

### 3. Complete the first dashboard survey

1. If the account has not completed the survey, wait for the survey modal to
   appear.
2. Review the survey fields and submit synthetic, non-sensitive answers.
3. Confirm the modal closes and the dashboard remains usable.
4. If the modal is closed without submitting, confirm it can be opened later
   from the profiling links.

### 4. Review the dashboard

Confirm that the signed-in student can see:

- The student profile summary in the left sidebar.
- The main feed and the create-post area.
- Connection suggestions in the right sidebar.
- A footer showing `© 2025 Qalib Network`.
- The sidebar quick links.

Test the sidebar links one at a time:

| Link | Route | Expected result |
| --- | --- | --- |
| Home | `/dashboard` | Returns to the student dashboard |
| Profiling > QEQ Survey | `/survey-form` | Opens the QEQ survey |
| Profiling > QEQ My Profile | `/qeq-profile` | Shows the QEQ profile view |
| Profiling > Bigfive Survey | `/big-five-add` | Opens the Big Five survey |
| Profiling > Big Five My Profile | `/big-five-profile` | Shows the Big Five profile |
| My Connections | `/my-connections` | Shows the student's connections |
| Library | `/resources` | Opens the resources page in a new tab |
| My Dream Team > Match Me | `/run-pso` | Opens profile matching |
| My Dream Team > Dream Team | `/dream-team` | Opens the dream-team view |
| My Dream Team > Add Members | `/dream-team-add` | Opens dream-team member management |
| Cohort | `/my-cohort` | Shows today's cohort users |

### 5. Review the student profile

1. Open **Profile** from the profile menu or `/profile`.
2. Confirm the name and profile information load.
3. Confirm the default avatar/cover presentation works when no photos exist.
4. Use **Update Profile** and save a small, synthetic change.
5. Upload a consent-approved test profile photo and cover photo if the
   reviewer has suitable test images.
6. Confirm the updated photos are displayed after the page refreshes.
7. Do not upload a real student's image or personally identifying document.

### 6. Review discovery and connections

1. Use the navigation search field to search for an existing synthetic test
   user.
2. Confirm matching users show a name and cohort/program summary.
3. Open a result and verify the profile view loads.
4. Open **My Connections** and verify the connection count and cards load.
5. If a connection exists, open its profile and test the remove action only
   with an intentionally created test connection.
6. Open **Cohort** and confirm that the page handles both populated and empty
   results.

### 7. Review profiling results

1. Open the QEQ survey and verify the question controls, progress/submit
   behavior, and success state.
2. Return to **QEQ My Profile** and confirm results are displayed after survey
   completion.
3. Open and complete the Big Five survey with synthetic answers.
4. Open **Big Five My Profile** and confirm the result visualization loads.
5. Open **Match Me** and confirm the matching page either returns results or
   presents a clear empty/error state.

### 8. Review content and resources

1. Create a test post with non-sensitive text.
2. Confirm the post appears in the feed.
3. Verify that the feed remains readable on a narrow browser window.
4. Open **Library** and confirm resources are available or that an empty state
   is clear.

### 9. Sign out and verify protection

1. Open the profile menu and select **Logout**.
2. Confirm the application returns to the public landing page.
3. Directly open `/dashboard`, `/profile`, and `/my-connections`.
4. Confirm each protected page redirects to `/login`.
5. Close the browser or clear the test session before handing the account to
   another reviewer.

## Reviewer notes and boundaries

- Use only synthetic names, answers, posts, and photos.
- Never paste credentials or JWT tokens into an issue, pull request, commit,
  screenshot, or this guide.
- The student flow uses the live API. Avoid destructive actions unless the
  step explicitly calls for testing them on test data.
- Admin routes (`/layout` and `/adminhome`) are outside the student review.
- If a request fails, capture the browser-visible message and the route being
  tested; do not expose authorization headers or response secrets.
- Record each result as **Pass**, **Fail**, or **Blocked**, with the route and
  a short reproduction note.

## Review record

| Area | Status | Notes |
| --- | --- | --- |
| Landing page and navigation | ☐ | |
| Registration and login | ☐ | |
| Dashboard and first survey | ☐ | |
| Profile and photo upload | ☐ | |
| QEQ profiling | ☐ | |
| Big Five profiling | ☐ | |
| Connections and search | ☐ | |
| Dream team and cohort | ☐ | |
| Posts and resources | ☐ | |
| Logout and protected routes | ☐ | |
