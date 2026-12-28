import type { ImageMetadata } from 'astro';
import type { Project } from './model';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/*/*.{png,jpg,jpeg,webp}');
export async function asset(folder: string, file: string) {
  const load = files['../assets/' + folder + '/' + file];
  return load ? (await load()).default : undefined;
}

export async function gallery(project: Project, preview = false) {
  const items = project.images ?? [];
  const cover = items.find(item => item.cover) ?? items[0];
  const images = [];
  for (const { file, alt } of preview && cover ? [cover] : items) {
    const src = await asset(project.slug, file);
    if (!src) throw new Error(`Missing image: ${project.slug}/${file}`);
    images.push({ src, alt });
  }
  return images;
}
