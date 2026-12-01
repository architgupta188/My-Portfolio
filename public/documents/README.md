# Resume PDF Directory

Place your finalized resume file here as:

`public/documents/resume.pdf`

Then set `resume.isPlaceholder` to `false` inside `data/personal.ts`:
- The **Resume** section renders an inline PDF preview (`<iframe>`) and enables one-click PDF downloads.
- The **Download Resume** action in the hero section also becomes a direct PDF download automatically.
