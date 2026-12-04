/**
 * Class that stores the player's local offline session data for the server.
 */
export class BedrockSession {
    constructor(sessionObject?: any);
    /** @type {import('crypto').UUID} */
    uuid: import("crypto").UUID;
    xuid: number;
    /** @type {import('crypto').UUID} */
    pfid: import("crypto").UUID;
    /** @type {import('crypto').UUID} */
    ssignid: import("crypto").UUID;
    set sessionObject(session: {
        uuid: `${string}-${string}-${string}-${string}-${string}`;
        xuid: number;
        pfid: `${string}-${string}-${string}-${string}-${string}`;
        ssignid: `${string}-${string}-${string}-${string}-${string}`;
    });
    get sessionObject(): {
        uuid: `${string}-${string}-${string}-${string}-${string}`;
        xuid: number;
        pfid: `${string}-${string}-${string}-${string}-${string}`;
        ssignid: `${string}-${string}-${string}-${string}-${string}`;
    };
    validate(name: any): void;
    generateSession(name: any): void;
    generatePfid(): void;
    generateSsignid(): void;
    generateUuid(name: any): void;
}
export class CustomPClient extends PClient {
    /**
     * @param {Record<string, any>} options
     * @param {typeof baseOptions['session']} sessionOrObject
     */
    constructor(options?: Record<string, any>, sessionOrObject?: (typeof baseOptions)["session"]);
    session: BedrockSession;
    isInit: boolean;
    Clog: () => void;
    conLog: (m: any) => void;
    _connect: (sessionData: any) => Promise<any>;
    init(): void;
    _tick(): void;
    #private;
}
import { Client as PClient } from 'bedrock-protocol';
import baseOptions from "./Options.js";
//# sourceMappingURL=CustomPClient.d.ts.map