import { registerPlaceLoadHooks } from '@twinfile/twinfile'
import { checkPlaceArchetype } from '@twinfile/twinfile/place/check/place-archetype.js'

registerPlaceLoadHooks({ checkPlaceArchetype })