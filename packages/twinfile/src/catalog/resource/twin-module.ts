import { createHeadTwinTypeModule } from '@twinfile/twinfile';

export const kind = 'resource' as const;

export const module = createHeadTwinTypeModule({ kind });
