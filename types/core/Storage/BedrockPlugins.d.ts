export declare class BedrockPlugins {
    plugins: {};
    /**
     * Unloads a plugin from the BedrockPlugins instance.
     * @param {*} plugin
     */
    unloadPlugin(plugin: any, name: any): boolean;
    /**
     *
     * @template {new (...args: any[]) => any} T
     * @param {T} plugin
     * @param {string} [name]
     * @returns {InstanceType<T>|undefined}
     */
    getPlugin<T extends new (...args: any[]) => any>(plugin: T, name?: string): InstanceType<T> | undefined;
    hasPlugin(plugin: any, name?: any): boolean;
    /**
     * Returns the plugin if it is loaded, otherwise it loads it.
     * @template {new (...args: any[]) => any} T
     * @param {T} plugin
     * @param {string} [name]
     * @returns {InstanceType<T>}
     */
    getOrLoadPlugin<T extends new (...args: any[]) => any>(plugin: T, name?: string): InstanceType<T>;
    /**
     * Loads a single plugin into the BedrockPlugins instance.
     * @template {new (...args: any[]) => any} T
     * @param {T} plugin
     * @param {string} name
     * @param {boolean} [safeLoad=false] If a plugin with that name has already been loaded, returns false and does not overwrite it.
     * @returns {InstanceType<T>}
     */
    loadPlugin<T extends new (...args: any[]) => any>(plugin: T, name: string, safeLoad?: boolean): InstanceType<T>;
    /**
     * Loads multiple plugins into the BedrockPlugins instance.
     * @param {object|Array} plugins - An object with plugin names as keys and plugin instances as values, or an array of plugin instances.
     */
    loadPlugins(plugins: object | any[]): void;
}
//# sourceMappingURL=BedrockPlugins.d.ts.map