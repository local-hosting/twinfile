import type { Journey } from '@twinfile/twinfile/character';
import { requireJourneyById } from '@twinfile/twinfile/character';

import type { Story } from '../../types/story-narrative.js';

export function resolveJourneyForStory(story: Story, journeys: readonly Journey[]): Journey {
  return requireJourneyById(journeys, story.binding.journeyId.trim());
}
