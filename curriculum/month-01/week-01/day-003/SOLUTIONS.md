# SOLUTIONS — Day 3: Lists, Tables & Semantic HTML5 Structure

## Solution 1 — Easy (`recipe.html`)
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Masala Chai Recipe</title>
  </head>
  <body>
    <header><h1>Classic Masala Chai</h1></header>
    <main>
      <section>
        <h2>Ingredients</h2>
        <ul>
          <li>1 cup water</li>
          <li>1 cup milk</li>
          <li>2 tsp black tea leaves</li>
          <li>1 crushed cardamom pod</li>
          <li>Sugar to taste</li>
        </ul>
      </section>
      <section>
        <h2>Preparation Steps</h2>
        <ol>
          <li>Boil water with crushed cardamom.</li>
          <li>Add tea leaves and simmer for 2 minutes.</li>
          <li>Pour in milk and sugar, then bring to a boil.</li>
          <li>Strain into a cup and serve hot.</li>
        </ol>
      </section>
    </main>
    <footer><p>Happy Brewing!</p></footer>
  </body>
</html>
```

## Solution 2 — Medium (`grades.html`)
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Student Marks</title>
  </head>
  <body>
    <main>
      <h1>Week 1 Assessment Scores</h1>
      <table>
        <thead>
          <tr>
            <th scope="col">Student</th>
            <th scope="col">Subject</th>
            <th scope="col">Score</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Aarav</td><td>HTML5</td><td>92</td></tr>
          <tr><td>Priya</td><td>HTML5</td><td>96</td></tr>
          <tr><td>Rohan</td><td>HTML5</td><td>88</td></tr>
        </tbody>
        <tfoot>
          <tr><td colspan="2">Class Average</td><td>92</td></tr>
        </tfoot>
      </table>
    </main>
  </body>
</html>
```

## Solution 3 — Challenge (`blog.html`)
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>DevNotes Blog</title>
  </head>
  <body>
    <header>
      <h1>DevNotes</h1>
      <nav aria-label="Main navigation">
        <ul>
          <li><a href="#posts">Posts</a></li>
          <li><a href="#topics">Topics</a></li>
        </ul>
      </nav>
    </header>
    <main id="posts">
      <article>
        <h2>Why Semantic HTML Matters</h2>
        <p>Semantic tags improve accessibility and search engine ranking.</p>
        <a href="#">Read more</a>
      </article>
      <article>
        <h2>Mastering Relative File Paths</h2>
        <p>Use ../ to navigate cleanly up a directory level.</p>
        <a href="#">Read more</a>
      </article>
    </main>
    <aside id="topics">
      <h2>Popular Topics</h2>
      <ul>
        <li>HTML5</li>
        <li>CSS3</li>
        <li>JavaScript</li>
      </ul>
    </aside>
    <footer><p>&copy; 2026 DevNotes</p></footer>
  </body>
</html>
```
