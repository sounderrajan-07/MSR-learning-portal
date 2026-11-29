# SOLUTIONS — Day 4: HTML5 Forms, Inputs, Labels & Native Validation

## Solution 1 — Easy (`newsletter.html`)
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Newsletter Signup</title>
  </head>
  <body>
    <main>
      <h1>Weekly Tech Digest</h1>
      <form action="/subscribe" method="post">
        <div>
          <label for="name">Full Name</label>
          <input id="name" name="name" type="text" required minlength="2" />
        </div>
        <div>
          <label for="email">Email Address</label>
          <input id="email" name="email" type="email" required />
        </div>
        <button type="submit">Subscribe</button>
      </form>
    </main>
  </body>
</html>
```

## Solution 2 — Medium (`booking.html`)
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Event Booking</title>
  </head>
  <body>
    <main>
      <h1>MERN Summit 2026</h1>
      <form action="/book" method="post">
        <fieldset>
          <legend>Ticket Details</legend>
          <div>
            <label for="attendee">Attendee Name</label>
            <input id="attendee" name="attendee" type="text" required />
          </div>
          <div>
            <label for="qty">Tickets (1-5)</label>
            <input id="qty" name="quantity" type="number" min="1" max="5" value="1" required />
          </div>
          <p>Select Tier:</p>
          <label><input type="radio" name="tier" value="standard" required /> Standard</label>
          <label><input type="radio" name="tier" value="vip" /> VIP</label>
          <label><input type="radio" name="tier" value="student" /> Student</label>
          <div>
            <label><input type="checkbox" name="terms" required /> I accept the event terms</label>
          </div>
        </fieldset>
        <button type="submit">Reserve Seat</button>
      </form>
    </main>
  </body>
</html>
```

## Solution 3 — Challenge (`apply.html`)
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Junior Developer Application</title>
  </head>
  <body>
    <main>
      <h1>Apply for Junior MERN Developer</h1>
      <form action="/apply" method="post">
        <div>
          <label for="applicant-name">Full Name</label>
          <input id="applicant-name" name="fullName" type="text" required minlength="2" />
        </div>
        <div>
          <label for="applicant-email">Email</label>
          <input id="applicant-email" name="email" type="email" required />
        </div>
        <div>
          <label for="portfolio">Portfolio URL</label>
          <input id="portfolio" name="portfolioUrl" type="url" placeholder="https://example.com" />
        </div>
        <div>
          <label for="role">Target Role</label>
          <select id="role" name="role" required>
            <option value="">-- Choose a role --</option>
            <option value="frontend">Frontend Developer</option>
            <option value="backend">Backend Developer</option>
            <option value="mern">Full Stack MERN</option>
          </select>
        </div>
        <div>
          <label for="exp">Years of Experience</label>
          <input id="exp" name="experience" type="number" min="0" max="30" required />
        </div>
        <div>
          <label for="cover">Why should we hire you?</label>
          <textarea id="cover" name="coverNote" rows="4" minlength="20" required></textarea>
        </div>
        <button type="submit">Submit Application</button>
      </form>
    </main>
  </body>
</html>
```
