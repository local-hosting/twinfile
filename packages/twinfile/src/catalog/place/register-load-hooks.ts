import { registerPlaceLoadHooks } from '@twinfile/twinfile';

import { checkPlaceArchetype } from './check/place-archetype.js';

registerPlaceLoadHooks({ checkPlaceArchetype });