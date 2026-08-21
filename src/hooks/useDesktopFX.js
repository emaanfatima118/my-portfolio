import { usePointerFine } from './usePointerFine.js';
import { useMediaQuery } from './useMediaQuery.js';

/**
 * Gates cursor-follow decorations (custom cursor, magnetic buttons, 3D
 * tilt/spotlight cards). True only when the device has a precise pointer
 * AND the viewport is wide enough to be a real desktop layout — a mouse
 * user who simply narrows their browser window (testing "mobile") should
 * get the same clean, non-tilted layout as an actual phone, instead of
 * a stray cursor dot and skewed 3D transforms fighting the narrow layout.
 */
export function useDesktopFX() {
  const isFine = usePointerFine();
  const isWide = useMediaQuery('(min-width: 860px)');
  return isFine && isWide;
}
