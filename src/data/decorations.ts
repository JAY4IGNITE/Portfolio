import type { DecorativeImage } from '@/types/portfolio';

export const aboutDecorativeImages: DecorativeImage[] = [
  {
    src: '/assets/decorative/moon_icon.webp',
    alt: 'Moon icon',
    className:
      'hidden lg:block w-[92px] xl:w-[138px] absolute top-[6%] left-[1.5%] xl:left-[3%] z-0 opacity-90',
    fadeProps: { delay: 0.1, x: -60, y: 0, duration: 0.8 },
  },
  {
    src: '/assets/decorative/3d_object.webp',
    alt: '3D object',
    className:
      'hidden lg:block w-[88px] xl:w-[128px] absolute bottom-[8%] left-[2%] xl:left-[4.5%] z-0 opacity-90',
    fadeProps: { delay: 0.25, x: -60, y: 0, duration: 0.8 },
  },
  {
    src: '/assets/decorative/lego_icon.webp',
    alt: 'Lego icon',
    className:
      'hidden lg:block w-[96px] xl:w-[144px] absolute top-[8%] right-[1.5%] xl:right-[3%] z-0 opacity-90',
    fadeProps: { delay: 0.15, x: 60, y: 0, duration: 0.8 },
  },
  {
    src: '/assets/decorative/3d_group.webp',
    alt: '3D group',
    className:
      'hidden lg:block w-[96px] xl:w-[144px] absolute bottom-[8%] right-[2%] xl:right-[4.5%] z-0 opacity-90',
    fadeProps: { delay: 0.3, x: 60, y: 0, duration: 0.8 },
  },
];
