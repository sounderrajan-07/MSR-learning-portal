# SOLUTIONS — Day 11: Tailwind CSS Utility-First Styling & Responsive Grids

## Solution 1 — Easy (`exercise-1/index.html`)
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Tailwind Card</title>
    <script src="https://cdn.tailwindcss.com"></script>
  </head>
  <body class="bg-slate-50 text-slate-900 p-6">
    <main class="max-w-md mx-auto mt-10 p-6 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-4">
      <h1 class="text-xl font-bold">Aarav Patel</h1>
      <p class="text-sm text-slate-600">Full Stack MERN Developer in training.</p>
      <button class="px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold transition-colors">
        Contact Me
      </button>
    </main>
  </body>
</html>
```

## Solution 2 — Medium (`exercise-2/index.html`)
```html
<section class="max-w-5xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <article class="p-6 bg-white rounded-2xl border border-slate-200">Card 1</article>
  <article class="p-6 bg-white rounded-2xl border border-slate-200">Card 2</article>
  <article class="p-6 bg-white rounded-2xl border border-slate-200">Card 3</article>
</section>
```
