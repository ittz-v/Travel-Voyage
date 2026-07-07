/**
 * Image map – Resolves backend image filenames to Vite-imported asset URLs.
 *
 * The backend returns filenames like "goa.png". This module maps them
 * to the actual Vite-processed import paths so images display correctly
 * without the backend serving static files.
 */

import goaImg from '../assets/images/destinations/goa.png';
import keralaImg from '../assets/images/destinations/kerala.png';
import ladakhImg from '../assets/images/destinations/ladakh.png';
import japanImg from '../assets/images/destinations/japan.png';
import baliImg from '../assets/images/destinations/bali.png';
import parisImg from '../assets/images/destinations/paris.png';
import switzerlandImg from '../assets/images/destinations/switzerland.png';
import maldivesImg from '../assets/images/destinations/maldives.png';

const imageMap = {
  'goa.png': goaImg,
  'kerala.png': keralaImg,
  'ladakh.png': ladakhImg,
  'japan.png': japanImg,
  'bali.png': baliImg,
  'paris.png': parisImg,
  'switzerland.png': switzerlandImg,
  'maldives.png': maldivesImg,
};

/**
 * Resolve a backend image filename to a Vite asset URL.
 * Falls back to a placeholder gradient if the image isn't found.
 */
export function resolveImage(filename) {
  if (!filename) return null;
  return imageMap[filename] || null;
}

export default imageMap;
