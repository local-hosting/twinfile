import { createHeadTwinTypeModule } from '@twinfile/twinfile';

export const kind = 'event' as const;

export const module = createHeadTwinTypeModule({ kind });
