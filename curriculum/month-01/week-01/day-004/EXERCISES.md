# HANDS-ON EXERCISES — Day 4: HTML5 Forms, Inputs, Labels & Native Validation

## Problem 1 — Easy: Newsletter Signup Form
- Create `newsletter.html` with a `<form method="post">` containing:
  - `Full Name` (`type="text"`, `required`, `minlength="2"`)
  - `Email` (`type="email"`, `required`)
  - `Subscribe` submit `<button type="submit">`
- Every input must have a paired `<label for="...">` and `name`.

## Problem 2 — Medium: Event Ticket Booking Form
- Create `booking.html` using `<fieldset>` and `<legend>`:
  - `Attendee Name` (`text`, `required`)
  - `Number of Tickets` (`number`, `min="1"`, `max="5"`, `required`)
  - `Ticket Tier` (3 `radio` buttons sharing `name="tier"`: `Standard`, `VIP`, `Student`)
  - `Terms Accepted` (`checkbox`, `required`)

## Problem 3 — Challenge: Job Application Form
- Create `apply.html` with `<main>`, `<form method="post">`:
  - Personal Info (`name`, `email`, `portfolioUrl` with `type="url"`)
  - Role dropdown (`<select>` with 3 roles: Frontend, Backend, Full Stack MERN)
  - Experience (`number`, `min="0"`, `max="30"`)
  - Cover note (`<textarea rows="4" minlength="20" required>`)
  - Verify clicking every `<label>` focuses its input and native validation blocks empty submits.
