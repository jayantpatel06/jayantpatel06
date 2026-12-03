import fs from 'node:fs';
import path from 'node:path';

const readmePath = path.resolve(process.cwd(), 'README.md');
let content = fs.readFileSync(readmePath, 'utf8');

const mobileSectionRegex = /<!-- MOBILE_ICONS_START -->[\s\S]*?<!-- MOBILE_ICONS_END -->\s*/;
const mobileMatch = content.match(mobileSectionRegex);

if (!mobileMatch) {
  console.log('No MOBILE_ICONS section found in README.md; skipping responsive rewrite.');
  process.exit(0);
}

const mobileSrcs = [...mobileMatch[0].matchAll(/src="([^"]+)"/g)].map((m) => m[1]);
if (mobileSrcs.length !== 4) {
  throw new Error(`Expected 4 mobile icon SVGs, found ${mobileSrcs.length}`);
}

const socialsSectionRegex = /<!-- SOCIALS_START -->([\s\S]*?)<!-- SOCIALS_END -->/;
const socialsMatch = content.match(socialsSectionRegex);
if (!socialsMatch) {
  throw new Error('Could not find SOCIALS_START/SOCIALS_END section in README.md');
}

let socialsBlock = socialsMatch[1];

const socialLinks = [
  { href: 'https://linkedin.com/in/jayantpatel06', alt: 'LinkedIn' },
  { href: 'https://leetcode.com/u/jayantpatel06', alt: 'LeetCode' },
  { href: 'https://chatnexus.me', alt: 'ChatNexus' },
  { href: 'https://instagram.com/_jayantpatel_', alt: 'Instagram' },
];

socialLinks.forEach(({ href, alt }, idx) => {
  const escapedHref = href.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const linkRegex = new RegExp(
    `<a href="${escapedHref}"><img src="([^"]+)"(?:\\s+width="[^"]+")?(?:\\s+height="[^"]+")?\\s*\\/><\\/a>`
  );
  const match = socialsBlock.match(linkRegex);
  if (!match) {
    throw new Error(`Could not find desktop social link for ${href} in SOCIALS section`);
  }
  const desktopSrc = match[1];
  const mobileSrc = mobileSrcs[idx];
  const replacement = `<a href="${href}"><picture><source media="(max-width: 600px)" srcset="${mobileSrc}" /><img src="${desktopSrc}" alt="${alt}" /></picture></a>`;
  socialsBlock = socialsBlock.replace(linkRegex, replacement);
});

content = content.replace(socialsSectionRegex, socialsBlock.trim().replace(/<\/a><a /g, '</a>&nbsp;&nbsp;<a '));
content = content.replace(mobileSectionRegex, '');

fs.writeFileSync(readmePath, content, 'utf8');
console.log('Updated README.md with responsive <picture> social icons for mobile.');
