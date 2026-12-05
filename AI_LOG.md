# AI log

In this exam the only AI tool I used was Claude. I used it for brainstorming, explaining concepts I didn't understand and placeholder text. The code is written independently.

## 13.11.2026

**Purpose:** Understanding TypeScript errors in the register form and AccountTypeSelector(single parent element in JSX, missing venueManager property, implicit any type, incorrect import)

**Outcome:** I resolved the error by connecting the AccountTypeSelector to form state with a boolean value and passing it to the register request, so users can choose between customer and venue manager.

## 17.11.2026

**Purpose:** Debugging why keyboard tab did not visibly reach the account type radio buttons.

**Outcome:** Learned that a radio group is one tab stop navigated with arrow keys.

## 18.11.2026

**Purpose:** Rubber ducking on whether to store the access token in localStorage or in httpOnly cookies

**Outcome:** I chose httpOnly cookies so that the token can't be read by the client side and can be read on the server for protected pages and role-based elements.

## 18.11.2026

**Purpose:** Rubber ducking when components need "use client" in the Next.js App Router and server actions with cookies.

**Outcome:** I wrote the login server action with a try/catch and made the login page as a server component and only the form as a client component. I also wrote the session file with two cookies, httpOnly, secure only in production, sameSite "lax" and a one week maxAge. Once I had that I could write the functions to create, read and delete the session.

## 19.11.2026

**Purpose:** Rubber ducking on structuring the header for both mobile and desktop

**Outcome:** I made the header an async server component that shows different links when logged in or out by reading the session. I made the mobile menu a client component because it uses a state to open and close.

## 23.11.2026

**Purpose:** Rubber ducking on showing the rating as stars

**Outcome:** Chose to round down so ratings are never shown higher than they are, with the exact rating as sr-only text. I mapped over an array of five stars.

## 24.11.2026

**Purpose:** Rubber ducking the venue search (reading searchParams on the home page, and filtering by guests count with Number and maxGuests)

**Outcome:** I understood that the input adds the search to the URL and the page reads that URL with searchParams and will return the venues that match the values in either name or description. I also added that the user can filter the number of guests and it will return venues within that guest range.

## 24.11.2026

**Purpose:** Rubber ducking showing a message when the search has no results (checking array length).

**Outcome:** The search bar stays visible and a message is shown when no venues match by checking if the array length is 0. I did this instead of checking if the list existed because an empty list in JavaScript is truthy.

## 25.11.2026

**Purpose:** Rubber ducking how to render the facilities from the venue's meta object

**Outcome:** I used Object.entries with destructuring in map to render each facility with a check or cross icon and screen reader text for included or not included

## 26.11.2026

**Purpose:** Rubber ducking role-based rendering in BookingForm

**Outcome:** I made it so the server action checks the role on the server. All the roles can see the calendar, but it renders differently depending on what role you have.

## 27.11.2026

**Purpose:** Debugging why Tailwind classes did not work on my DayPicker calendar.

**Outcome:** I asked both the teacher and Claude and together we figured out that it got overridden by DayPicker's CSS. So I had to import DayPicker's CSS into the components layer in my globals.css so that my Tailwind classes override the DayPicker classes.

## 29.11.2026

**Purpose:** Understanding React state setters and creating a handleToggle function for the Edit Avatar/cancel button

**Outcome:** I learned the difference between a state value and its setter, that a boolean is toggled with ! instead of set to an empty string and why an arrow function is needed in onClick but not inside a named function. I created handleToggle to open/close the form and clear old messages.

## 29.11.2026

**Purpose:** Rubber ducking the avatar update.

**Outcome:** I struggled with the shape of the request body, after thinking of it as an envelope I understood that the API expects url and alt wrapped in an avatar object.

## 01.12.2026

**Purpose:** Rubber ducking the create venue form

**Outcome:** I made both the page and server action so that it checks that the user is a venue manager. I understood that I need both the checks so that the server can make sure it is a venue manager that sends the request, but also a check on the page itself so only venue managers can reach the page and other users don't access a form they can't use. After creating a venue the user is redirected to the new venue page, using the id returned from the API.

## 02.12.2026

**Purpose:** Rubber ducking the DeleteVenueButton

**Outcome:** I had written it in the wrong order so the venue got deleted before the confirmation came, it ignored window.confirm. I flipped it around and then it worked.

## 02.12.2026

**Purpose:** Rubber ducking how venue managers can see upcoming bookings for their venues

**Outcome:** I found the venues-by-profile endpoint and confirmed by logging that bookings include customer data, so I added an optional customer field to the Booking type.

## 02.12.2026

**Purpose:** Rubber ducking the edit page with an ownership check

**Outcome:** It got clear that I only checked if an owner existed. So then I understood I had to compare the owner with the logged in user.
