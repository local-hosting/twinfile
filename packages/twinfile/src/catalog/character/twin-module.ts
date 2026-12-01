import { createHeadTwinTypeModule } from '@twinfile/twinfile';

export const kind = 'character' as const;

export const module = createHeadTwinTypeModule({ kind });
