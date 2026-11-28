# Custom domain setup

Repository: https://github.com/lessallan/JimmyBranch.com

GitHub Pages source: `main`, repository root.

Before changing DNS, set `jimmybranch.com` as the custom domain in repository Settings → Pages. GitHub should create a `CNAME` file containing `jimmybranch.com`.

Required DNS records:

| Type | Name | Value |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | lessallan.github.io |

Inspect existing records first. Replace only conflicting website records and preserve email and verification records. Remove conflicting apex AAAA records or replace them with GitHub Pages IPv6 addresses from the documentation.

As of November 28, 2026, public registration records list registrar 1API and nameservers NS33.DOMAINCONTROL.COM / NS34.DOMAINCONTROL.COM. Public DNS returns SERVFAIL, with the assigned nameservers refusing queries. The authoritative DNS zone needs to be restored or configured through the domain account before these records can resolve.

After DNS resolves, verify the apex and www redirect, wait for GitHub's TLS certificate, enable Enforce HTTPS, and confirm HTTPS serves the page.

Reference: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site
