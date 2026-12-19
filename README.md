# Snow UI Dashboard Starter

Three working screens in a free Next.js App Router project. Filter store orders, move deals through a CRM pipeline and edit workspace roles. Built with TypeScript and [Snow UI](https://github.com/holakirr/snow-ui).

[Open in StackBlitz](https://stackblitz.com/github/holakirr/snow-ui-dashboard-starter) · [Open in CodeSandbox](https://codesandbox.io/p/github/holakirr/snow-ui-dashboard-starter) · [Deploy on Vercel](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fholakirr%2Fsnow-ui-dashboard-starter)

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

[Build a custom dashboard](https://pro.snow-ui.holakirr.com/builder#via-github) or [explore additional paid layouts in Snow UI Pro](https://pro.snow-ui.holakirr.com/#via-github). This starter is MIT licensed and runs independently of Pro.
