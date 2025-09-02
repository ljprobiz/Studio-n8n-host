# **App Name**: n8n Host

## Core Features:

- User Sign-Up/Login: Secure user authentication powered by NextAuth.js or Clerk, allowing users to manage their individual n8n instances.
- Instance Creation: Users can create fully isolated n8n instances (including a dedicated database) with a single click.
- Instance Management: A clean dashboard to start, stop, and monitor the status (Running, Stopped, Error) of individual n8n instances.
- Dynamic Subdomain Routing: Suggests creative, available subdomains to users using Gemini AI, with instant, secure routing and SSL managed automatically by a Traefik reverse proxy. The LLM will use its tool to query a database of existing subdomains.
- AI-Powered Onboarding: Provides new users with personalized n8n workflow suggestions based on their role or industry, powered by Gemini.  The LLM will use its tool to query a database of existing workflows.
- Subscription Management: Handles user subscriptions and billing securely, powered by Stripe.
- Access Link Display: The dashboard prominently displays the unique, secure access link (e.g., `user-project.n8nhost.com`) for each active n8n instance.

## Style Guidelines:

- Primary color: Soft blue (`#74A4BC`), evoking trust and stability, critical for a service managing user data.
- Background color: Light gray (`#F0F4F7`), for a clean, modern, and unobtrusive interface.
- Accent color: Light orange (`#E5954A`), to highlight important actions and calls to action.
- Font pairing: 'Inter' (sans-serif) for body text, for a modern and easily-readable feel, and 'Space Grotesk' (sans-serif) for headlines, for a slightly more techy, computerized feel.
- Use clear and consistent icons to represent instance status (running, stopped) and actions (start, stop).
- The dashboard layout should provide a clear overview of all instances with their status and access links.