import { BaseModule } from "#lib/Client/Modules/BaseModule";
import { BlobsManager } from "../BlobsManager.js";
export declare class BlobsHandler extends BaseModule {
    #private;
    have: any[];
    missing: any[];
    resetCache(): void;
    /** @type {BlobsManager} */
    get hashMap(): BlobsManager;
    injector(bot: any): void;
    startCollectChunks(): void;
    startRequestBlobs(): void;
}
//# sourceMappingURL=blobs.d.ts.map