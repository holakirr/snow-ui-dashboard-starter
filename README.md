# Snow UI Dashboard Starter

Three working screens in a free Next.js App Router project. Filter store orders, move deals through a CRM pipeline and edit workspace roles. Built with TypeScript and [Snow UI](https://github.com/holakirr/snow-ui).

[**Try the live store dashboard**](https://pro.snow-ui.holakirr.com/react/commerce#via-dashboard-starter). Choose **Packing** and search for **1084** to find the $56 order. Switch to **Pro · Commerce** to compare the two dashboards.

[Download ZIP](https://github.com/holakirr/snow-ui-dashboard-starter/archive/refs/heads/main.zip) · [Deploy on Vercel](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fholakirr%2Fsnow-ui-dashboard-starter)

![Filtering orders, moving a deal and switching billing periods in light and dark themes](preview/tour.gif)

## Run locally

Use Node.js 22 LTS and npm. Clone the repository and run these commands from its root.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm run build` and `npm run typecheck` to check your changes.

| Route | Try it | Source | Light / dark |
| --- | --- | --- | --- |
| / | Search for 1084 and check the filtered amount | [Orders](components/AdminStarter.tsx) | [Light](preview/screen0.png) / [Dark](preview/screen1.png) |
| /crm | Move Forma to Won | [Deals](components/CrmStarter.tsx) | [Light](preview/screen2.png) / [Dark](preview/screen3.png) |
| /team | Change Mika’s role and select Annual | [Team](components/SaasStarter.tsx) | [Light](preview/screen4.png) / [Dark](preview/screen5.png) |

Sample data lives inside each component. Changes reset on reload. No API keys, database, authentication or real billing are involved.

## Customize

Start with the data arrays in the component files and the CSS beside each one. Edit the shared navigation in [app/navigation.tsx](app/navigation.tsx).

This starter is MIT licensed and runs independently of Snow UI Pro.
