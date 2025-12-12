import {
  createRouteMatcher,
  nextjsMiddlewareRedirect,
  convexAuthNextjsMiddleware,
} from "@convex-dev/auth/nextjs/server";

import routes from "./lib/routes";

const isPublicPage = createRouteMatcher([routes.login, routes.signup]);

export default convexAuthNextjsMiddleware(async (request, { convexAuth }) => {
  // If Not Authenticated and not a public page, redirect to login
  if (!isPublicPage(request) && !(await convexAuth.isAuthenticated())) {
    return nextjsMiddlewareRedirect(request, routes.login);
  }

  // If Authenticated and a public page, redirect to home
  if (isPublicPage(request) && (await convexAuth.isAuthenticated())) {
    return nextjsMiddlewareRedirect(request, routes.home);
  }
});

export const config = {
  // The following matcher runs middleware on all routes
  // except static assets.
  matcher: ["/((?!.*\\..*|_next).*)", "/", "/(api|trpc)(.*)"],
};
