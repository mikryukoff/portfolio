import type { ImageMetadata } from 'astro';
import type { Project } from './model';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/*/*.{png,jpg,jpeg,webp}');
export async function asset(folder: string, file: string) {
  const load = files['../assets/' + folder + '/' + file];
  return load ? (await load()).default : undefined;
}

export async function gallery(project: Project) {
  const images = [];
  for (const { file, alt } of project.images ?? []) {
    const src = await asset(project.slug, file);
    if (src) images.push({ src, alt });
  }
  return images;
}
