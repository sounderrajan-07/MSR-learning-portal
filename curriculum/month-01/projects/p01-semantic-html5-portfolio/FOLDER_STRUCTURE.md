# FOLDER STRUCTURE

```text
p01-semantic-html5-portfolio/
├── .gitignore              # Excludes .DS_Store, Thumbs.db, .env
├── README.md               # Project documentation & live link
├── index.html              # Home page (Bio, Skills, 6-Month Roadmap)
├── assets/
│   └── avatar.svg          # Vector developer portrait
└── pages/
    ├── projects.html       # Featured project cards (<article>)
    └── contact.html        # Accessible contact form (<form method="post">)
```

### Naming Rules Enforced
- All folders and filenames are **lowercase** with hyphens (`contact.html`, `avatar.svg`)—never spaces or uppercase letters.
- Root entry file is `index.html` so web servers load it automatically at `/`.
