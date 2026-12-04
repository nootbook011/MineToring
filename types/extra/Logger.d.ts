export const LEVELS: Readonly<{
    debug: 0;
    info: 1;
    warn: 2;
    error: 3;
}>;
export class Logger {
    static name: string;
    static LEVELS: Readonly<{
        debug: 0;
        info: 1;
        warn: 2;
        error: 3;
    }>;
    constructor(level?: number, logPath?: any, logName?: string);
    level: number;
    set logPath(newPath: any);
    get logPath(): any;
    set logName(newName: string);
    get logName(): string;
    get logFile(): any;
    createLog(type: any, message: any, logLevel?: number): boolean;
    print(): void;
    write(): void;
    #private;
}
//# sourceMappingURL=Logger.d.ts.map