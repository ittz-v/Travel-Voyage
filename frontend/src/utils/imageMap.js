/**
 * Image map – Resolves backend image filenames to Vite-imported asset URLs.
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

export const companionFilenameMap = {
  'explorer': 'The Explorer.png',
  'photographer': 'The Photographer.png',
  'backpacker': 'The Dreamer.png',
  'adventurer': 'The Trickster.png',
  'nature-lover': 'The Navigator.png',
  'luxury': 'The Musician.png',
  'family': 'The Cheerleader.png',
  'nomad': 'The Bodyguard.png',
  'scholar': 'The Scholar.png',
  'survivalist': 'The Detective.png'
};

/**
 * Resolve a backend image filename to a Vite asset URL.
 */
export function resolveImage(filename) {
  if (!filename) return null;
  return imageMap[filename] || null;
}

/**
 * Resolve a companion character ID to its high-quality 3D portrait asset.
 */
export function resolveCompanionImage(companionId) {
  const filename = companionFilenameMap[companionId] || 'The Explorer.png';
  return `/Characters-VoyageQuest/${filename}`;
}

/**
 * Extract companion name dynamically from its filename.
 */
export function extractCompanionName(companionId) {
  const filename = companionFilenameMap[companionId] || 'The Explorer.png';
  return filename.replace('.png', '').replace(/_/g, ' ');
}

export default imageMap;
