type NavbarEdges = {
  hidden: boolean;
  storyTop: number;
  storyBottom: number;
  storyDocumentTop: number;
  headerHeight: number;
  viewportHeight: number;
  atMaxScroll: boolean;
};

/** Keeps the navbar hidden until the story block is mostly gone, with an 8px edge hysteresis. */
export function nextStoryNavbarHidden({ hidden, storyTop, storyBottom, storyDocumentTop, headerHeight, viewportHeight, atMaxScroll }: NavbarEdges): boolean {
  const startsWithStory = storyDocumentTop <= headerHeight + 8;
  const beforeStory = startsWithStory && storyTop > headerHeight;
  if (beforeStory) return true;
  if (!startsWithStory && storyTop > headerHeight + 8) return false;
  const storyBoundary = viewportHeight / 2;
  if (hidden) return storyBottom >= storyBoundary - 8 && !atMaxScroll;
  return storyBottom > storyBoundary + 8 && !atMaxScroll;
}
