<div align="center">

<img src="https://github.com/UniqueProject-X.png?size=200" width="120" alt="UniqueProject X" />

# ✦ UNIQUE BOT ✦

### Every new repo. Every new release. Announced in Discord — instantly, automatically.

[![Notify](https://github.com/ArshiaRahnama/unique-discord-bot/actions/workflows/notify.yml/badge.svg)](https://github.com/ArshiaRahnama/unique-discord-bot/actions/workflows/notify.yml)
![Runs on](https://img.shields.io/badge/runs%20on-GitHub%20Actions-0d1117?logo=githubactions&logoColor=C9A84C&labelColor=0d1117&color=C9A84C)
![Discord](https://img.shields.io/badge/delivers%20to-Discord-0d1117?logo=discord&logoColor=C9A84C&labelColor=0d1117&color=C9A84C)
![Node](https://img.shields.io/badge/node-20-0d1117?logo=nodedotjs&logoColor=C9A84C&labelColor=0d1117&color=C9A84C)
![Dependencies](https://img.shields.io/badge/dependencies-0-0d1117?labelColor=0d1117&color=C9A84C)
![Servers](https://img.shields.io/badge/hosting-none%20needed-0d1117?labelColor=0d1117&color=C9A84C)

[**🌐 Website**](https://arshiahub.ir/#unique) · [**⚡ UniqueProject-X**](https://github.com/UniqueProject-X) · [**👤 Arshia Rahnama**](https://github.com/ArshiaRahnama)

</div>

---

## ⚡ What is this?

The official announcement bot of **[UniqueProject X](https://github.com/UniqueProject-X)** — premium FiveM / VMP scripts for **ESX** and **QBCore**.

The moment a new project goes live on GitHub, it lands in our Discord as a clean, rich card. No manual posting. No server. No maintenance.

## ✨ Features

| | |
|---|---|
| 🆕 **New repository cards** | Preview image, bilingual description (فارسی / English), language, license, tags, stars, forks |
| 🚀 **Release announcements** | Tag, changelog and direct download links the second a release is published |
| 📦 **One-line install** | Every card ships with a ready-to-paste `ensure Resource_Name` |
| 🛡️ **Never spams** | Remembers what it already announced — zero duplicates, rate-limit safe, auto-retry on failure |
| 🎯 **Role pings** | Optionally mention a Discord role on every drop |
| 🌍 **Zero hosting** | Runs entirely on GitHub's servers. Free. Always on. |
| 🧩 **Zero dependencies** | One tiny Node script. Nothing to break. |

## 🧬 How it works

```mermaid
flowchart LR
    A["Every 15 min<br/>GitHub Actions"] --> B["Scan<br/>UniqueProject-X repos"]
    B --> C{"Anything new?"}
    C -->|no| D["Done"]
    C -->|"new repo or release"| E["Build rich embed"]
    E --> F["Post to Discord"]
    F --> G["Save state.json"]
```

## 🖼️ What you get in Discord

> **#01 Unique_Garage**  
> Garage, parking and parking-meter system for FiveM (ESX & QBCore) with live 3D vehicle preview, fines, keys and server-side anti-dupe.
>
> `Lua` · `AGPL-3.0` · ⭐ 12 · 🍴 4 · 🕒 2 days ago  
> **Tags** `garage` `impound` `esx` `qbcore`  
> **Install** `ensure Unique_Garage`  
> [GitHub](https://github.com/UniqueProject-X) · [Website](https://arshiahub.ir/#unique) · [Download ZIP](https://github.com/UniqueProject-X)

## 🔧 Run your own

<details>
<summary><b>Fork it for your organization (4 steps)</b></summary>

<br/>

1. **Fork** this repo and set your org name in `.github/workflows/notify.yml` (`ORG`).
2. Create a Discord webhook: *Edit Channel → Integrations → Webhooks → New Webhook*.
3. Add it as a repository secret named `DISCORD_WEBHOOK_URL` (optional: `DISCORD_ROLE_ID`).
4. Open the **Actions** tab → run **Unique Discord Notify** once with `test`, then with `backfill`.

Edit `overrides.json` to add custom Persian / English descriptions per repository.

</details>

<details>
<summary><b>🇮🇷 توضیح فارسی</b></summary>

<div dir="rtl">

<br/>

**یونیک بات** ربات اعلام‌کننده‌ی رسمی **UniqueProject X** است.
هر ریپو یا ریلیز جدید که روی گیت‌هاب منتشر شود، خودکار با یک کارت زیبا در دیسکورد اعلام می‌شود؛ بدون هاست، بدون سرور، کاملاً رایگان.

- 🆕 کارت ریپوی جدید با تصویر، توضیح فارسی و انگلیسی، تگ‌ها، ستاره و فورک
- 🚀 اعلام ریلیز جدید با لینک دانلود
- 📦 دستور نصب آماده‌ی `ensure` روی هر کارت
- 🛡️ بدون تکرار و بدون اسپم

</div>

</details>

---

<div align="center">

**Built with ♥ by [Arshia Rahnama](https://github.com/ArshiaRahnama)** · [arshiahub.ir](https://arshiahub.ir)

<sub>UniqueProject X — clean · fast · ready to run</sub>

</div>
