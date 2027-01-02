# About public folder

The public folder is accessible by everyone. It contains images, icons and other files for SEO purposes such as
robots.txt and sitemap.xml.

# Robots.xml

It tells crawlers which pages can be indexed from our website. Meta tags in HTML's head with name 'robots' can be:

- follow: Page can be seen by crawlers.
- nofollow: Page cannot be seen by crawlers.
- index: Page will appear in search results.
- noindex: Page will not appear in search results, even if other websites put a link to that page.

If any of those do not appear, it will be considered as 'index, follow'. In the robots.txt we have:

- User-agent: it indicates bots to allow or block access. If you put '*' it will affect every bot. After this
property we can use: 
    - Allow: to allow access to those bots.
    - Disallow: to block access to those bots.


# Sitemap.xml

This file allows crawlers to see the actual web structure. It gives information about updating date and its frequency and
priority for helping to index the pages. There is no need to put here private pages like the dashboard. The used tags are:

- loc: it represents the absolute url where we can access the page.
- lastmod: the date of the last update.
- changefreq: it indicates the update frequency.
- priority: from 0 to 10. It indicates the page importance in the website. Default is 0.5.

# Reference

For more information about this, please take a look at the following sites:

Robots.txt:

- https://wildandfreetools.com/blog/robots-txt-angular-vue-django-php-apps/#s1
- https://medium.com/@z.miguelpinto/implementing-the-robots-txt-file-on-angular-149eb91303ad
- https://toolprime.dev/robots-txt/angular
- https://stackoverflow.com/questions/51277433/what-is-the-difference-between-index-follow-or-follow
- https://seoparanovatos.com/blog/que-es-un-robots-txt/

Sitemap.xml:

- https://stackoverflow.com/questions/37699956/sitemap-xml-in-angular-spa
- https://seocrawler.ai/es/blog/changefreq-y-priority-en-el-sitemap
- https://javascript.plainenglish.io/adding-static-sitemaps-in-angular-apps-for-better-seo-and-google-indexing-ccf0febecb30
- https://antonioecheverria.es/diccionario/seo/sitemap/
