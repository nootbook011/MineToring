import { Client as PClient } from 'bedrock-protocol';
import baseOptions from "./Options.js";
export declare class BedrockSession {
    /** @type {import('crypto').UUID} */
    uuid: import('crypto').UUID;
    xuid: number;
    /** @type {import('crypto').UUID} */
    pfid: import('crypto').UUID;
    /** @type {import('crypto').UUID} */
    ssignid: import('crypto').UUID;
    constructor(sessionObject?: any);
    get sessionObject(): {
        uuid: `${string}-${string}-${string}-${string}-${string}`;
        xuid: number;
        pfid: `${string}-${string}-${string}-${string}-${string}`;
        ssignid: `${string}-${string}-${string}-${string}-${string}`;
    };
    set sessionObject(session: {
        uuid: `${string}-${string}-${string}-${string}-${string}`;
        xuid: number;
        pfid: `${string}-${string}-${string}-${string}-${string}`;
        ssignid: `${string}-${string}-${string}-${string}-${string}`;
    });
    validate(name: any): void;
    generateSession(name: any): void;
    generatePfid(): void;
    generateSsignid(): void;
    generateUuid(name: any): void;
}
export declare class CustomPClient extends PClient {
    #private;
    isInit: boolean;
    Clog: () => void;
    conLog: (m: any) => void;
    _connect: (sessionData: any) => Promise<any>;
    session: any;
    /**
     * @param {Object} options
     * @param {typeof baseOptions['session']} sessionOrObject
     */
    constructor(options?: any, sessionOrObject?: typeof baseOptions['session']);
    init(): void;
    _tick(): void;
}
//# sourceMappingURL=CustomPClient.d.ts.map