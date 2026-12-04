# Holidaze

![Holidaze home page](docs/holidaze-home.png)

This is my Project Exam 2 at Noroff, a venue booking app built with Next.js and the Noroff API. As a visitor you can browse venues, register and log in. As a customer you can book venues and view upcoming bookings. As a venue manager you can create, edit and delete venues as well as see the bookings for your venues.

## Live site

[View the Holidaze app on Vercel](https://project-exam-2-nine.vercel.app)

## Features

### All users/visitors

- View a list of venues
- Search for a specific venue by name, description or filter by number of guests
- View a single venue page
- Register as a customer or venue manager (stud.noroff.no email)
- View a calendar with available and booked dates

### Customers

- Log in and log out
- Create a booking
- View upcoming bookings
- Update avatar

### Venue managers

- Log in and log out
- Create, edit and delete a venue
- View upcoming bookings for the venues they manage
- Update avatar

## Built with

- React
- TypeScript
- Next.js 16
- Tailwind CSS v4
- ESLint
- Lucide React
- React DayPicker
- Noroff API
- Vercel

## Getting started

### Installation

1. Clone the repository:

```bash
git clone https://github.com/Theanordhoy/project-exam-2.git
```

2. Navigate to the project directory:

```bash
cd project-exam-2
```

3. Install dependencies:

```bash
npm install
```

4. Get an API key:

- [Register at Noroff's API Key](https://docs.noroff.dev/docs/v2/auth/api-key) (use your @stud.noroff.no email).
- Log in at the same page.
- Copy the `key` from the response.

5. Set up locally:

- Copy the example file:

```bash
cp .env.example .env.local
```

- Paste your key into `API_KEY` in `.env.local`.

The file should look like this:

```env
API_KEY=your-api-key-here
```

6. Run the development server:

```bash
npm run dev
```

7. See the project:

Open [http://localhost:3000](http://localhost:3000) with your browser to see the site.

## AI usage

AI used for brainstorming, rubber ducking and placeholder text. Code written independently.

[View the AI_LOG](AI_LOG.md)

## Contact

Thea Nordhøy Kristensen
