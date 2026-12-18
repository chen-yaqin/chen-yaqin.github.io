# Yaqin Chen's Personal Homepage

This repository contains the source for Yaqin Chen's personal homepage.

The website presents academic and professional information, including research, publications, projects, teaching, talks, and other personal materials.

It is a static website that can be hosted directly with standard HTML, CSS, and related assets.

The Sites build (`bash scripts/build-sites.sh`) stamps each footer with the actual
build timestamp, displayed in the America/Chicago time zone. For a direct static
upload or GitHub Pages publication, run `node scripts/stamp-last-updated.mjs .`
before publishing to refresh the source HTML too. The date is visible without
JavaScript and stays fixed until the next publication.
