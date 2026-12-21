import type { APIRoute, GetStaticPaths } from 'astro';
import fs from 'node:fs';
import path from 'node:path';
import { getChangelogFiles } from '../ts/changelogUtils';

const directory = path.resolve('src/content/docs');

export const getStaticPaths: GetStaticPaths = () =>
  getChangelogFiles(directory)
    .filter((file) => file.endsWith('.md'))
    .map((file) => ({
      params: { slug: file.slice(0, -3) },
      props: { file },
    }));

export const GET: APIRoute = ({ props }) =>
  new Response(fs.readFileSync(path.join(directory, props.file), 'utf8'), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
