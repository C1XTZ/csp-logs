import type { APIRoute } from 'astro';
import versions from '../data/versions.json';

const base = 'https://c1xtz.github.io/csp-logs';

export const GET: APIRoute = () => {
  const entries = versions.groups.flat();
  const list = (isPreview: boolean) =>
    entries
      .filter((entry) => entry.isPreview === isPreview)
      .map((entry) => `- [${entry.versionName}](${new URL(entry.link + '/', base).href})`)
      .join('\n');

  const content = `# Custom Shaders Patch Changelog Archive

> An unofficial archive of Custom Shaders Patch (CSP) changelogs for Assetto Corsa. It collects changelogs for Public and Preview versions that have been publicly available at some point, dating back to 2018. Internal development and testing builds are excluded.

CSP is developed by x4fab. C1XTZ independently maintains this archive by compiling the official changelogs written by x4fab. Version pages include the changelog and, when available, the build ID, publication date and SHA-256 hash of the offical release ZIP.

## Archive

- [Home](${base}/): Introduces the archive, shows its coverage of ${versions.counts.total} versions (${versions.counts.releases} Public and ${versions.counts.previews} Preview), and links to the latest changelogs.
- [Latest Public](${base}/latest/public/): Shows the changelog for the newest Public release in the archive. Public builds are free to download.
- [Latest Preview](${base}/latest/preview/): Shows the changelog for the newest Preview build in the archive. Preview builds are generally available to x4fab's Patreon supporters and may include additional features.
- [Version table](${base}/versions/): Lists versions and dates, links to changelogs, and lets readers quickly copy build IDs for Lua or INIpp usage.

## Reading changelogs as Markdown

Each archived changelog is also available as Markdown. Replace the trailing slash of a version page URL with .md. For example, ${base}/0-3-2p67/ is available at ${base}/0-3-2p67.md.

The version lists below link to the HTML pages. Use the Markdown URL when you need the changelog text and its metadata directly.

## Related sites

These resources belong to the wider CSP project and community.

- [Official CSP documentation](https://docs.acstuff.club/): Provides configuration and scripting guides for Custom Shaders Patch.
- [Official CSP changelogs](https://docs.acstuff.club/changelogs/): Publishes official release notes. The site went online in December 2026 and may not offer earlier releases.
- [Official CSP Public downloads](https://acstuff.club/patch/): Provides Public builds for download outside of Content Manager.
- [Official CSP Discord](https://discord.gg/nM4Xkrt): Hosts community discussion and bug reporting for Custom Shaders Patch.
- [x4fab's Patreon](https://www.patreon.com/x4fab): Gives supporters of CSP developer x4fab access to Preview releases.
- [Custom Shaders Patch on GitHub](https://github.com/ac-custom-shaders-patch): Hosts repositories related to CSP under the ac-custom-shaders-patch organization.

## Public releases

${list(false)}

## Preview releases

${list(true)}
`;

  return new Response(content, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
