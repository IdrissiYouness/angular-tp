# Angular routing flow

## How the app is arranged

```text
src/index.html                Browser document; contains <app-root>
└── src/main.ts               Starts Angular with the root App and appConfig
    └── src/app/app.config.ts Registers the router with provideRouter(routes)
        └── src/app/app.routes.ts Maps URL paths to page components
            └── src/app/app.html Has the shared layout and <router-outlet>
                ├── Home page  src/app/home/
                └── About page src/app/about/
```

`index.html` does not list pages. Angular boots `App`; the router chooses which page to show inside its `<router-outlet>` based on the URL.

## Enable and connect pages

1. Create a standalone page component, for example `src/app/contact/contact.ts` and its template/style files. Keep each page's files together.
2. Add routes in `src/app/app.routes.ts`:

   ```ts
   import { Routes } from '@angular/router';
   import { Home } from './home/home';
   import { About } from './about/about';

   export const routes: Routes = [
     { path: '', component: Home },
     { path: 'about', component: About },
     { path: '**', redirectTo: '' },
   ];
   ```

3. In `src/app/app.html`, keep shared navigation/layout and one outlet:

   ```html
   <nav>
     <a routerLink="/">Home</a>
     <a routerLink="/about">About</a>
   </nav>
   <router-outlet />
   ```

4. Import `RouterOutlet` and `RouterLink` in `App`'s `imports` in `src/app/app.ts`. `provideRouter(routes)` is already configured in `app.config.ts`.
5. Run `bun run start`, then visit `/` or `/about` at the local server address.

## Good habits

- Treat each route component as a page; use smaller components inside pages for reusable pieces.
- Keep the header/navigation in `App`, and let the outlet render the active page. Do not place page components directly beside the outlet.
- Use `routerLink` for in-app navigation instead of hard-coded links or manually changing `location`.
- Put more specific routes before a wildcard (`**`) fallback. Add a dedicated not-found page as the app grows.
- For larger apps, lazy-load page groups with `loadComponent` or `loadChildren` so pages load when needed.
- Keep route data and URL parameters in the route configuration; read changing parameters through Angular's router APIs.
