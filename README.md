# PROCUT Engineering Website

A database-free corporate website for PROCUT Engineering, Harare, Zimbabwe.

## Stack

- Next.js 16 App Router
- React 19 and TypeScript
- Tailwind CSS 4 (with custom responsive CSS)
- Lucide React icons

## Requirements

- Node.js 20.9 or later (Node.js 22 LTS recommended)
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm run start
```

## Update company details

Edit `config/site.ts`. This is the central source for the company name, tagline, address, phone numbers, WhatsApp number, email addresses, website and announcement bar.

The supplied contact details are configured as provided:

- Phone: 0772 340 505 / 0774 344 444
- WhatsApp: 263772340505 (first number)
- Email: sales@procut.co.zw
- Secondary email: procutmetalfab@gmail.com
- Address: 55 Kelvin North, Graniteside, Harare

To change the WhatsApp destination, update `SITE_CONFIG.whatsapp` in `config/site.ts`.

## Edit website content

- `data/content.ts`: homepage services, industries, process steps, FAQs, testimonials and gallery labels.
- `data/products.ts`: product catalogue, categories, descriptions and technical information.
- `app/page.tsx`: homepage section composition.
- `app/about/page.tsx`: about page content.
- `app/capabilities/page.tsx`: manufacturing and service capability content.
- `app/globals.css`: visual design and responsive styling.

Gallery images are illustrative stock images, not confirmed PROCUT project photographs. Replace the image URLs in `app/page.tsx` with approved company photography before publishing. Testimonials are shown as supplied by the company and should be approved for public use.

## Quotation form limitations

This version intentionally has no database or server-side enquiry storage. The quote form prepares an email to `sales@procut.co.zw` (or WhatsApp as fallback). The visitor must send the prepared message themselves. The browser does not upload or transmit attachments; visitors must manually attach the selected drawing/photo to their email or WhatsApp message.

## Deployment

Deploy to a Node.js-compatible platform such as Vercel. Import the project repository, use the default Next.js build settings, and deploy. No database or database environment variables are required.

## Notes

- Product prices are not displayed.
- Product ratings, dimensions, materials, enclosure protection and electrical specifications must be confirmed against each approved project specification; do not treat illustrative catalogue text as a final technical offer.
- The contact page displays the supplied street address as text only. A map is intentionally omitted until the precise location is verified.
