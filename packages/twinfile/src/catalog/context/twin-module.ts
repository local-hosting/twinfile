import { createHeadTwinTypeModule } from '@twinfile/twinfile';

export const kind = 'context' as const;

export const module = createHeadTwinTypeModule({ kind });
