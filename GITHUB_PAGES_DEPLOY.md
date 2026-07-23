# GitHub Pages Deployment

This project includes a static GitHub Pages version in `docs/`.

## Fastest deployment path

1. Create a GitHub repository.
2. Push the contents of this project to the repository.
3. In GitHub, open `Settings` -> `Pages`.
4. Under `Build and deployment`, choose:
   - `Source`: `Deploy from a branch`
   - `Branch`: `main`
   - `Folder`: `/docs`
5. Save and wait for GitHub Pages to publish.

Your default site URL will usually be:

- `https://<github-username>.github.io/<repository-name>/`

If you want the cleaner root-style URL:

- `https://<github-username>.github.io/`

use a repository named exactly:

- `<github-username>.github.io`

## To make it searchable by Google

1. Keep the site public.
2. Use a stable public URL.
3. Optionally bind a custom domain in GitHub Pages.
4. Leave the site online for indexing.
5. Optionally submit the URL to Google Search Console.

Google indexing is not immediate. It often takes days or longer after the site becomes publicly accessible.
