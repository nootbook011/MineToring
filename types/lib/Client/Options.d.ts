declare namespace _default {
    let offline: boolean;
    let version: string;
    let host: string;
    let port: number;
    let username: string;
    let botDir: string;
    namespace skin {
        let officialSkinName: string;
        let skinPath: string;
        let capePath: string;
        let armSize: "wide" | "slim";
    }
    let physics: boolean;
    namespace settings {
        let viewDistance: number;
        let cache: boolean;
    }
    let chatHistorySize: number;
    namespace session {
        let uuid: string;
        let pfid: string;
        let xuid: string;
        let ssignid: string;
    }
    let pingBeforeConnect: boolean;
    let clientConnectTimeout: number;
    let loadingTimeout: number;
    let fastLoading: boolean;
    let ignoreProtocolErrors: boolean;
    namespace logging {
        let level: number;
        let logToFile: boolean;
    }
}
export default _default;
//# sourceMappingURL=Options.d.ts.map