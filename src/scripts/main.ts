/**
 * Client entry. Each feature is a small module that only runs if its markup exists.
 */
import { initInteractions } from './interactions';
import { initNav } from './nav';
import { initReveal } from './reveal';
import { initSmoothScroll } from './smooth';
import { initWork } from './work';

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

initSmoothScroll(reduceMotion);
initReveal(reduceMotion);
initNav();
initWork(reduceMotion);
initInteractions(reduceMotion);
