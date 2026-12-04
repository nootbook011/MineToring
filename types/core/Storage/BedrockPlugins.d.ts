export class BedrockPlugins {
    plugins: {};
    /**
     * Unloads a plugin from the BedrockPlugins instance.
     * @param plugin
     * @param {string|undefined} [name]
     */
    unloadPlugin(plugin: any, name?: string | undefined): boolean;
    /**
     *
     * @template {new (...args: any[]) => any} T
     * @param {T} plugin
     * @param {string|undefined} [name]
     * @returns {InstanceType<T>|undefined}
     */
    getPlugin<T extends new (...args: any[]) => any>(plugin: T, name?: string | undefined): InstanceType<T> | undefined;
    hasPlugin(plugin: any, name?: any): boolean;
    /**
     * Returns the plugin if it is loaded, otherwise it loads it.
     * @template {new (...args: any[]) => any} T
     * @param {T} plugin
     * @param {string|undefined} [name]
     * @returns {InstanceType<T>}
     */
    getOrLoadPlugin<T extends new (...args: any[]) => any>(plugin: T, name?: string | undefined): InstanceType<T>;
    /**
     * Loads a single plugin into the BedrockPlugins instance.
     * @template {new (...args: any[]) => any} T
     * @param {T} plugin
     * @param {string|undefined} name
     * @param {boolean} [safeLoad=false] If a plugin with that name has already been loaded, returns false and does not overwrite it.
     * @returns {InstanceType<T>}
     */
    loadPlugin<T extends new (...args: any[]) => any>(plugin: T, name: string | undefined, safeLoad?: boolean): InstanceType<T>;
    /**
     * Loads multiple plugins into the BedrockPlugins instance.
     * @param {Record<string, any>|Array<any>} plugins - An object with plugin names as keys and plugin instances as values, or an array of plugin instances.
     */
    loadPlugins(plugins: Record<string, any> | Array<any>): void;
}
//# sourceMappingURL=BedrockPlugins.d.ts.map