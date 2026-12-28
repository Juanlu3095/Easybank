# Angular routes guide

This document serves as a guide for using routing in this project since there is translations and server in this project.
In this case, the routes files have been moved to a folder changing imports in app.config.ts and app.config.server.ts.

## Files

In this folder we have two files for routes:

### app.routes.ts

In this file we have "urlRoutes", an object of objects with url translations which are used in components/header to make easier
to navigate between both locales (english and spanish) when obtaining actual route and the target one.

We have also "routes" which contains routes list using urlRoutes from before for urls and the component/page to render. Here we use guards
to allow or not access to each page. "data" is used to pass a variable to guard function. For example, instead of using "hasRoleGuard(UserRole.CLIENT)"
we can use the function reference and pass the variable throught "data". This way you can use that variable in guard with route.data.

Translated urls to spanish are in locale/messages.es.xlf.

### app.routes.server.ts

In the other hand we have app.routes.server which is used to indicate the render mode for each page since Angular v18 when using SSR.
For improving SEO we use PRERENDER mode and for those pages which don't need it, we used CLIENT mode, which is the case for dashboard.