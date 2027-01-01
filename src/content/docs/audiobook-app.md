---
title: Use an audiobook app
description: Get AudioBooth or Audiobookshelf and sign in with your Fluxx login.
keywords: ["AudioBooth", "Audiobookshelf", "audiobook app", "books.fluxx.stream", "download audiobooks", "iPhone audiobooks", "offline", "OIDC", "SSO"]
questions: ["How do I connect AudioBooth?", "How do I connect Audiobookshelf?", "Can I download audiobooks on my iPhone?", "What's the server address for audiobooks?", "Why did my audiobook app stop working?"]
---

You can [listen in Silo](/listen-to-audiobooks) without any of this. A separate
audiobook app is worth it if you listen a lot, or want to download books to an iPhone
or iPad, which Silo can't do yet.

You need an active RichFlix service.

| Your device | App |
| --- | --- |
| iPhone and iPad | [AudioBooth on the App Store](https://apps.apple.com/app/id6753017503) |
| Android phone and tablet | [Audiobookshelf on Google Play](https://play.google.com/store/apps/details?id=com.audiobookshelf.app) |

## AudioBooth on iPhone and iPad

1. Install [AudioBooth](https://apps.apple.com/app/id6753017503), open it, and add a server with this address: `https://books.fluxx.stream`
2. Under **Authentication Method**, choose **OIDC (SSO)**, then select **Login with
   SSO**. Ignore the note about redirect URIs: that's already done.

   ![AudioBooth's Server screen with the address books.fluxx.stream, OIDC (SSO) chosen and a Login with SSO button.](../../assets/screenshots/audiobooth-sso.webp)

3. Your iPhone asks whether AudioBooth may use `dashboard.richflix.club` to sign in.
   Select **Continue**.

   ![The iPhone message: AudioBooth wants to use dashboard.richflix.club to sign in, with Cancel and Continue.](../../assets/screenshots/audiobooth-continue.webp)

4. Sign in, if you're asked to.
5. Select **Connect**.

   ![The page Connect AudioBooth?, with a Connect button and the email address you're signed in with.](../../assets/screenshots/audiobook-connect.webp)

You're back in AudioBooth, and your audiobooks appear.

## Audiobookshelf on Android

:::note
We haven't tried these steps on a real Android device yet. If something looks different,
[tell us](/help#contact-fluxx-support).
:::

1. Install
   [Audiobookshelf](https://play.google.com/store/apps/details?id=com.audiobookshelf.app),
   open it, and enter this server address: `https://books.fluxx.stream`
2. Select **Sign in with Fluxx**.
3. Sign in, if you're asked to, then select **Connect**.

## Good to know

- Your place in each book is kept on our server, so you can stop in one app and carry
  on in another, or in Silo.
- You can be signed in on five devices. Signing in on a sixth signs out the oldest.

## Sign in again on AudioBooth

If AudioBooth stops loading your books, it may need you to sign in again. You don't have
to remove anything.

1. On AudioBooth's **Home** screen, select the name at the top left (**Audiobooks** or
   **Server**), then **Server Details**.
2. Under **Account** it says **Authentication Required**. Select **Re-authenticate**.

   ![The Account part of AudioBooth's Server screen, saying Authentication Required, with Re-authenticate below it.](../../assets/screenshots/audiobooth-sign-in-again.webp)

3. Choose **OIDC (SSO)**, select **Login with SSO**, then **Continue** and **Connect**, as
   you did the first time.

If it still doesn't load, check on the dashboard that your **RichFlix** service is
**Active**.

## Sign out a lost phone

1. Sign in to the [dashboard](https://dashboard.richflix.club/clientarea.php) and open
   your **RichFlix** service.
2. Under **Audiobook apps**, select **Sign out all apps**.

This signs out every audiobook app on all your devices. Silo itself isn't affected.

## If it doesn't work

- **The app asks for a username and password:** check the address. It must be
  `https://books.fluxx.stream`, with nothing after it.
- **"Start again in the app":** the sign-in page was open too long or was opened
  on its own. Close it and sign in from the app again.
- **It worked before and now it doesn't:** [sign in again](#sign-in-again-on-audiobooth).
- **We can't find your Silo account, or you're still stuck:**
  [contact Fluxx support](/help#contact-fluxx-support).

Using a different app? See [Audiobook apps with an API key](/audiobook-api-key).
