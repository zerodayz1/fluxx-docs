---
title: Audiobook apps with an API key (advanced)
description: Connect another Audiobookshelf-compatible app with an API key from the dashboard.
keywords: ["API key", "Audiobookshelf API", "advanced", "third-party audiobook app", "sa_"]
questions: ["Where do I get an API key?", "Can I use a different audiobook app?", "My API key is invalid"]
---

Most people don't need this. AudioBooth and Audiobookshelf
[sign in with your Fluxx login](/audiobook-app).

This is for other apps that work with Audiobookshelf servers and can sign in with an
API key. We don't test them and can't help with problems inside the app.

:::caution
Anyone with your key can use your whole account. Don't share it or post it on Discord.
We never ask for it.
:::

## Create a key

1. Sign in to the [dashboard](https://dashboard.richflix.club/clientarea.php) and open
   your **RichFlix** service.
2. Under **Advanced: API key**, select **Create key**.

   ![The Audiobook apps box on the dashboard, with the heading Advanced: API key and a Create key button.](../../assets/screenshots/audiobook-app-create.webp)

3. Select **Copy**. We show the key only once.
4. In the app, use the server address `https://books.fluxx.stream`, choose to sign in
   with an API key, and paste it. Don't type it. In AudioBooth, for example, it looks
   like this:

   ![AudioBooth's Server screen with API Key chosen, an empty API Key box and the Authenticate button.](../../assets/screenshots/audiobook-app-api-key.webp)

## Replace or delete it

You have one key at a time, and you can use it on more than one device.

- **Replace key** makes a new one. The old key stops working straight away.
- **Delete key** disconnects the apps that use it.

Neither signs out apps that use your Fluxx login.

## If the app says the key is invalid

Empty the box, then copy and paste the key again. It starts with `sa_`, in small
letters, with no space in front. If you no longer have it, select **Replace key**.

A suspended or cancelled service ends the key. Create a new one when the service is
active again.
