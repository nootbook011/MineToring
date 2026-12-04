export class BlobsHandler extends BaseModule {
    have: any[];
    missing: any[];
    resetCache(): void;
    /** @type {BlobsManager} */
    get hashMap(): BlobsManager;
    injector(bot: any): void;
    startCollectChunks(): void;
    startRequestBlobs(): void;
    #private;
}
import { BaseModule } from "#lib/Client/Modules/BaseModule";
import { BlobsManager } from "../BlobsManager.js";
//# sourceMappingURL=blobs.d.ts.map