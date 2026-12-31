---
layout: ../../layouts/ProseLayout.astro
title: SushiScout privacy policy
description: Draft. What our scouting app stores, who can see it, and how to delete your account.
contents: true
---

> **Draft.** Our mentors haven’t reviewed this policy yet, so it can change before it’s final.

This is the privacy policy for **SushiScout**, the FRC and FTC scouting app made by Sushi Squad, FRC Team 7461. **Redmond Robotics**, the Washington State nonprofit behind Sushi Squad, is responsible for the app and for this policy. “We” means Redmond Robotics and Sushi Squad. This policy covers the Android, iOS, macOS, Windows and web versions of the app. It does not cover the rest of this website.

Last updated: December 27, 2026

**The short version**

- We store your name and email address, so you can sign in and join your team. We delete them when you delete your account.
- Your scouting reports belong to your team. Other teams can’t see them in the app.
- The app has no ads and no advertising or analytics trackers. We don’t sell your data.
- If something breaks, we get a crash report with details about your device, but not your name or email address.
- You can delete your account at any time.

## Delete account

You can delete your SushiScout account yourself. You don’t need to install anything.

**In the app or in your browser**

1. Open SushiScout, or go to the [SushiScout web app](https://sushiscout26-a8f5d.web.app).
2. Sign in with Google. Use the same email address as your SushiScout account. This also works if you normally sign in on Windows or a Mac with a password.
3. Open the menu, select **settings**, then select **delete account**. If you aren’t in a team, the button is at the bottom of the screen where you join or create one.
4. Type “delete”, then select **delete forever**.

Do this on the device you scout with if you can. Reports that are still waiting to upload on your other devices are lost.

**If you can’t sign in**

Email [team@sushisquad.org](mailto:team@sushisquad.org?subject=Delete%20my%20SushiScout%20account) and ask us to delete your SushiScout account. Write from the email address of the account, so we know it’s yours.

**If you own a team**

Transfer the team to another member first, or delete the team. The app won’t delete your account until you do. Deleting a team also deletes its reports and events from SushiScout, but not the rows in your team’s Google Sheet.

### What is deleted

- Your sign-in account and your profile, with your name and email address.
- Your place in every team.
- Your name on scouting reports. It changes to “Deleted scout” in the app, and then in the Google Sheet your team has connected.

### What stays

- **The scouting reports.** They belong to your team, so they stay without your name.
- **A random account ID.** We keep it in a few records and logs, for example so an old sign-in can’t bring the account back. It has no name or email address with it.
- **Older versions of the data, for seven days.** Our database keeps them so we can undo a mistake.
- **Google’s backups of the sign-in service.** Google can take up to 180 days to remove your sign-in account from them.
- **Crash reports**, until Sentry deletes them. They don’t have your name or email address.
- **Copies outside our database.** These are files that someone exported, older versions of a Google Sheet, and sheets your team has disconnected.
- **Data on your own device.** Clear the app’s data, uninstall it, or clear the site data in your browser to remove it. On an iPhone or iPad, sign out, then delete the app. A Mac needs [one more step](#on-your-device).

### Names the app can miss

Reports don’t record which account made them. The app looks for the name and email address of your account, for the scouter name saved on the device you use, and for any other names you enter when you delete your account. It only looks in teams that you are in or were in. So it can miss:

- a nickname or another spelling that you didn’t enter
- your name in the comments of a report
- your name on a report made after you left a team, or after the team removed you

If two scouts in a team use the same name, both names are removed. If your name is still on a report, email us and we’ll remove it.

## What we store

**Your account**

- Your email address, from Google or from the email sign-in on Windows and Mac.
- Your name, if your Google account shares it.
- When you made the account and when you last signed in.
- Your teams, your role in each one, and when you joined.

If you use a password on Windows or a Mac, Google’s sign-in service handles it. We can’t see it.

Google’s sign-in service also keeps the link to your Google profile picture. The app doesn’t use it. Version 1.2.0 and older also saved this link in your profile. A newer version removes it the next time you sign in.

**What you enter**

- Scouting reports: the match, the robot’s team number, scores, ratings and comments.
- The scouter name on each report. You choose it, so it doesn’t have to be your full name.
- Your team’s number, its events, and the Google Sheet it connects.

Please don’t write personal details about anyone in the comments.

**What your device sends**

- Your IP address, when the app connects to our server or to the services below.
- Details about your device in crash reports. See [Crash reports](#crash-reports).

The app doesn’t ask for your age, location, contacts, photos, camera or microphone.

## What we use it for

- To sign you in, and to show who is in your team.
- To save, sync and export your team’s scouting reports.
- To find and fix problems, and to keep the app safe.

We don’t use your data for anything else.

## Who can see it

- **Your team.** Every member can see, change and delete the team’s reports, with the scouter names and comments.
- **Your team’s admins.** They can also see the name, email address and role of each member.
- **People with your team’s Google Sheet.** Your team can connect a sheet, and the app copies reports into it with the scouter names. Your team decides who can open it. Anyone in the team can also export reports to a file.
- **Us.** The few people who run SushiScout can reach the database to fix problems.
- **The companies in the next section**, which run parts of the app for us.

We would also share data if the law required us to. We never sell it.

People in other teams can’t see your team’s reports or members in the app. Anyone with your team’s invite code can join, so keep it private. An admin can change it.

## Services we use

SushiScout runs on services from other companies. They handle data for us so the app can work.

- **Google Firebase** runs the sign-in, the database, the server and the web app. Our database and Google’s sign-in service are in the United States, so your data is handled there. See [Privacy and Security in Firebase](https://firebase.google.com/support/privacy).
- **Google Sign-In** gives us your name and email address, and the link to your profile picture. **Google Sheets** gets the reports if your team connects a sheet. The app also downloads its fonts from Google, and the web app downloads some of its code from Google. See [Google’s privacy policy](https://policies.google.com/privacy).
- **Sentry** gets crash reports and timings. The web app downloads Sentry’s code from Sentry. See [Sentry’s privacy policy](https://sentry.io/privacy/).

Like any online service, these companies can see your IP address when your device connects to them. Firebase says it keeps them for a few weeks for the sign-in service, and for a few months for the web app. Our own server logs can include them too.

We don’t track you across other apps or websites, and we don’t let other companies do that through SushiScout. So the app works the same if your browser sends a “Do Not Track” signal.

## Crash reports

When something goes wrong, the app and our server send a report to Sentry so we can fix it. The app also sends some timings, such as how long it took to start, short log messages, and a note that the app was opened.

These can include:

- the kind of error, and where in the code it happened
- the app version
- the device model, the system or browser version, and the screen size
- the state of the device, such as memory, storage, battery and type of connection
- your language and time zone
- on Android, iOS and macOS, a random ID for that installation of the app

We set this up to leave out your name, email address, account and scouting data, and to tell Sentry not to save your IP address. The app also removes the text of an error before it sends a report. If Android, iOS or macOS itself reports a crash, that last step doesn’t run.

## On your device

The app keeps a copy of your team’s data on your device, so you can scout without a connection. It also saves your settings, such as your scouter name. Signing out doesn’t remove this copy. If you share a device, clear the app’s data when you’re done with it. iPhones, iPads and Macs don’t have a button for that, so sign out, then delete the app. If you only delete it, the device can keep you signed in.

A Mac also keeps the app’s data after you delete the app. To remove it, open Finder, select **Go**, then **Go to Folder**, and enter `~/Library/Containers`. Delete the folder named SushiScout or `com.sushiscout.frontend`.

## How long we keep it

We keep your account until you delete it. We keep reports until someone in the team deletes them, or the owner deletes the team. Reports in the trash stay there until someone deletes them forever.

Older versions of deleted data go away after seven days. Server logs are normally deleted after 30 days, and crash reports after 90 days at most.

## Security

Data is encrypted while it travels between the app and our services. Our server checks which team you belong to before it shows you any reports. When an admin removes someone, that person can’t save any more reports, but may be able to read them for up to an hour. No system is perfectly safe, so tell us if you find a problem.

## Your choices

These are for everyone, wherever you live:

- **See or correct your data.** Email us from the address of your account, and we’ll send you a copy of what we have or fix a mistake.
- **Delete it.** See [Delete account](#delete-account).
- **Object.** You can ask us to stop using your data, or to use less of it.

It’s free, and we’ll answer within one month.

## Outside the United States

Teams around the world can use SushiScout. If you’re in the European Union, the United Kingdom or another place with a similar privacy law, this also applies to you:

- **Who is responsible.** Redmond Robotics decides how the app uses your data. The law calls this the “controller”. Our email address is at the bottom of this page.
- **Our legal reason.** We rely on “legitimate interests”. We need your account and your team’s reports to run the app that your team chose to use. We need crash reports and logs to keep it working and safe. **You can object to this at any time.**
- **Where your data goes.** We and our main services are in the United States. Google and Sentry say they protect data from these places with the EU-U.S. Data Privacy Framework or standard contract terms approved by the European Commission.
- **Complaints.** You can complain to the data protection authority where you live. We’d like the chance to fix it first, so please email us.

We don’t make automatic decisions about you.

## Children

SushiScout is made for robotics teams with students aged 14 to 18, and their mentors. It isn’t meant for children under 13, so please don’t make an account if you are under 13.

The app doesn’t ask how old you are, so we can’t tell. If you’re a parent or mentor and a child under 13 has an account, email us and we’ll delete it.

## Changes

If we change this policy, we’ll update this page and the date at the top.

## Contact

Questions about your data? Email Redmond Robotics and Sushi Squad at [team@sushisquad.org](mailto:team@sushisquad.org).
