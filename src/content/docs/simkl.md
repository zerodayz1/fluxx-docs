---
title: Track everything you watch with Simkl
description: Keep one history of every movie and series you watch, on Fluxx and everywhere else.
keywords: ["Simkl", "tracker", "track what I watch", "watch history", "Netflix", "Plex", "Jellyfin", "Kodi", "Emby", "two-way sync", "scrobble", "Trakt"]
questions: ["What is Simkl?", "Can I see my watch history outside Silo?", "Can I track Netflix and Silo in one place?", "How do I connect Simkl to Silo?", "How do I connect Simkl to Emby?", "How do I keep Emby and Silo in sync?"]
---

**[Simkl](https://simkl.com) remembers everything you watch, wherever you watch it.** Connect
it once, and every movie and episode you finish in Silo is added for you. We recommend it.

It's a separate service with a free plan, and it isn't run by us.

## Why it's worth ten minutes

- **One history for everything.** Simkl also works with Netflix, Crunchyroll, Plex, Jellyfin,
  Kodi, and others. Watch the first season here and the second somewhere else, and you still
  know where you are.
- **It's yours.** Your history lives in your own account, outside Silo. If you ever use
  another service or server, it comes with you.
- **See it anywhere.** Look up what you've seen, what's next, and what's coming, from any
  browser.
- **It works both ways.** Something you watched elsewhere can show as watched in Silo too.
- **Nothing to remember.** You press **Play**. Simkl does the rest.

## Before you start

- A Simkl account is for one person. Each member of your family can connect their own to
  their own [Silo profile](/profiles).
- Simkl tracks what you **finish**. Something you're halfway through stays in the app you
  were watching in.
- Keeping your Simkl profile private is a paid option. On a free account, check what
  others can see in Simkl's settings.
- Set this up in a web browser. After that it works on every device.

## 1. Create a Simkl account

Go to [simkl.com](https://simkl.com) and sign up. If you already have an account, use that.

## 2. Connect it to Silo

1. Open [silo.fluxx.stream](https://silo.fluxx.stream) and switch to your profile.
2. Open **Settings > Watch Providers** and select **Connect** next to Simkl.
3. Select **Copy code**, open the page it offers, and paste the code there.
4. Back in Silo, select **Settings** on the Simkl card and turn on:
   - **Import watched history**
   - **Send watched changes**
   - **Scrobble playback**


Finish a short episode, then look at your history on [simkl.com](https://simkl.com). It should
be there within minutes.

## 3. Add your other services

Simkl lists what it works with on its [apps page](https://simkl.com/apps/). It can also
[import your history](https://simkl.com/apps/import/) from many other sites. Some of its
extras need a paid plan.

## Still using Emby?

Your Emby history [copies to Silo every night](/moving-from-emby) by itself. With Simkl, it
works in the other direction as well: finish something in Silo, and Emby marks it played.

:::caution[Emby is retiring in early 2027]
Silo is taking over, and Emby will be switched off. If something makes you go back to Emby,
**tell us now, while there's time to fix it**: a title that won't play, a missing feature, a
device that doesn't work.
[Open a ticket](/help#contact-fluxx-support) and say what you were trying to do. We'll look
at it as soon as we can.
:::

Use the **same Simkl account** you connected to Silo. If you use both RichFlix and Emby Express, do this on each.

1. Open Emby in a browser and sign in.
2. Select your user icon, then **Simkl**.
3. Select **Log In** and follow the code on the screen.
4. Under **Scrobbling options**, turn on **Autoscrobbling Movies** and **Autoscrobbling TV
   Shows**, then save.
5. Under **Import history**, turn on **Automatically import new Simkl history**. For
   **Check for new history**, choose **Every day**, or **Every 6 hours** if you swap often.

The first import reads your whole history, so give it a while.


The next time Emby checks, anything you finished in Silo is marked played there.

## If something doesn't show up

- **Did you get to the end?** A title you stopped early doesn't count as watched.
- **Is it on simkl.com?** If not, the app you watched in didn't send it. Look for an error on
  the Simkl card in Silo, or on the Simkl page in Emby, and connect again.
- **It's on Simkl but not in Silo or Emby?** Silo checks about once an hour, and Emby as often
  as you chose. On Emby's Simkl page you can also select **Import changes since the last
  import**.

[Sync with Simkl](/watch-sync) explains every option in Silo.
