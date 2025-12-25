import data from './placeholder-images.json';

export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

export const PlaceHolderImages: ImagePlaceholder[] = data.placeholderImages;

export function getImageUrl(id: string): string {
    const image = PlaceHolderImages.find(img => img.id === id);
    if (!image) {
        console.warn(`Image with id "${id}" not found.`);
        return 'https://picsum.photos/seed/error/400/400';
    }
    return image.imageUrl;
}
