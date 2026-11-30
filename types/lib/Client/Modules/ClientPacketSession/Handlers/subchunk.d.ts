import { BaseModule } from "#lib/Client/Modules/BaseModule";
import { Thread } from "#extra/Thread";
export declare class SubChunkHandler extends BaseModule {
    #private;
    loadQueue: Thread;
    injector(bot: any): void;
    startCollectChunks(): void;
    startRequestSubChunks(): void;
}
//# sourceMappingURL=subchunk.d.ts.map