# Homekind Free

A responsive home services website built with Next.js, React, TypeScript and Tailwind CSS. Start with one homepage, a searchable service catalog, five service detail pages, pricing, company information, area lookup, sample reviews, FAQs, contact and service request forms, privacy and terms pages.

## Try the included website

With Node.js 22 or later installed, open a terminal in the extracted project and run the following command. The included static export needs no npm installation to preview.

```sh
npm run preview
```

Open [the local preview](http://127.0.0.1:4180/). Use the ZIP checker with `78701`, select a service, choose a preferred date and enter fictional contact details. Review your summary or start again. The forms send no data, create no appointments and clear the summary on refresh. This demo has no backend.

Choose **Explore demo** to compare the customer, admin and technician dashboards. Links marked **Pro** open local screenshot previews. Select a screenshot to enlarge it or **Get Homekind Pro** to visit Wrapmarket.

Use the text size control to adjust reading size and spacing. The sun or moon switches appearance. These preferences are the only values saved by the template in local storage. Service and ZIP preselection can appear in the page URL.

## Develop locally

Install Node.js 22 or later and npm. Internet access is needed to install packages.

```sh
npm ci
npm run dev
```

Open the URL printed in your terminal. Run `npm run build` after editing to refresh the static files. Use the [deployment guide](docs/DEPLOYMENT.md) for testing and hosting.

## Package guide

- `src/app` contains the routes, metadata and styles.
- `src/lib/config.ts` holds brand settings, services, prices, coverage, FAQs, navigation and external links.
- `src/components` contains the page sections, forms and reading controls.
- `public/images` holds eight local photographs in responsive formats. The six screenshots in `public/previews` show the paid product.
- `out` contains the static website for root hosting.
- `scripts` and `tests` contain the build helpers and browser checks.
- Open `START-HERE.html` for offline guides. Run `npm run docs` after editing the Markdown sources.

## Next steps

- [Customize the website](docs/CUSTOMIZATION.md)
- [Build, test and deploy](docs/DEPLOYMENT.md)
- [Compare Free and Pro](docs/EDITIONS.md)
- [Explore Pro features](docs/PRO-FEATURES.md)
- [Image credits](docs/ASSET-LICENSES.md)
- [Dependency notices](docs/THIRD-PARTY-NOTICES.md)
- [Third-party license texts](docs/THIRD-PARTY-LICENSE-TEXTS.md)
- [Changelog](CHANGELOG.md)

Template by [Omar Faruq](https://wrapmarket.com/shop/omarfaruq). [Explore Homekind Pro](https://wrapmarket.com/item/homekind-home-services-booking-next-js-template-W9R0GN213) for the connected booking, customer, admin and technician interfaces.
