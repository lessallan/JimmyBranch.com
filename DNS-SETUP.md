# Custom domain setup

Repository: https://github.com/lessallan/JimmyBranch.com

GitHub Pages source: `main`, repository root.

Custom domain configured: `jimmybranch.com`. The committed `CNAME` file preserves this setting.

Required DNS records:

| Type | Name | Value |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | lessallan.github.io |

Inspect existing records first. Replace only conflicting website records and preserve email and verification records. Remove conflicting apex AAAA records or replace them with GitHub Pages IPv6 addresses from the documentation.

Configuration applied November 28, 2026:

- Replaced the old apex URL redirect to `http://jimmybranch.blogspot.com` with the four A records above, after explicit approval.
- Added `www` CNAME to `lessallan.github.io`.
- Changed registrar delegation from `ns33.domaincontrol.com` / `ns34.domaincontrol.com` to DNSimple's current nameservers: `ns1.dnsimple-edge.com`, `ns2.dnsimple-edge.net`, `ns3.dnsimple-edge.io`, `ns4.dnsimple-edge.org`.
- Website records have a 300-second TTL. Existing system records were preserved; the zone contained no email records.
- Authoritative DNS and Google public DNS return all four GitHub addresses. HTTP serves the expected page, and www redirects to the apex.

HTTPS verification remains pending: GitHub's DNS health check still sees the previous DNS failure, and its certificate has not been issued. Once GitHub resolves the new delegation, verify its certificate, enable Enforce HTTPS, and confirm both apex and www over HTTPS. Do not bypass certificate validation.


Reference: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site
