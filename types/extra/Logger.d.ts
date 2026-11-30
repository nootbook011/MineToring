export declare const LEVELS: Readonly<{
    debug: 0;
    info: 1;
    warn: 2;
    error: 3;
}>;
export declare class Logger {
    #private;
    static name: string;
    static LEVELS: Readonly<{
        debug: 0;
        info: 1;
        warn: 2;
        error: 3;
    }>;
    level: number;
    get logPath(): any;
    set logPath(newPath: any);
    get logName(): string;
    set logName(newName: string);
    get logFile(): any;
    constructor(level?: number, logPath?: any, logName?: string);
    createLog(type: any, message: any, logLevel?: number): boolean;
    print(): void;
    write(): void;
}
//# sourceMappingURL=Logger.d.ts.map