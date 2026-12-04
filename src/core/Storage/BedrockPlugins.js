import { PluginError } from '#extra/errors'

export class BedrockPlugins {
    plugins = {}

    /**
     * Unloads a plugin from the BedrockPlugins instance.
     * @param plugin 
     * @param {string|undefined} [name] 
     */
    unloadPlugin(plugin, name = undefined) {
        name ??= plugin?.name ?? plugin?.constructor?.name
        if (!name || !plugin) return false
        if (!this.plugins[name]) return true

        if (plugin?.unload && typeof plugin.unload === 'function') {
            try {
                plugin.unload(this)
            } catch (e) {
                throw new PluginError(`Failed to run plugin unload function ${name}: ${e.message}`)
            }
        }

        delete this.plugins[name]
        return true
    }

    /**
     * 
     * @template {new (...args: any[]) => any} T
     * @param {T} plugin
     * @param {string|undefined} [name]
     * @returns {InstanceType<T>|undefined}
     */
    getPlugin(plugin, name = undefined) { return this.plugins[name ?? plugin?.name ?? plugin?.constructor?.name] }

    hasPlugin(plugin, name = undefined) { return !!this.plugins[name ?? plugin?.name ?? plugin?.constructor?.name] }

    /**
     * Returns the plugin if it is loaded, otherwise it loads it.
     * @template {new (...args: any[]) => any} T
     * @param {T} plugin
     * @param {string|undefined} [name]
     * @returns {InstanceType<T>}
     */
    getOrLoadPlugin(plugin, name = undefined) {
        return this.getPlugin(plugin, name) ?? this.loadPlugin(plugin, name)
    }

    /**
     * Loads a single plugin into the BedrockPlugins instance.
     * @template {new (...args: any[]) => any} T
     * @param {T} plugin 
     * @param {string|undefined} name 
     * @param {boolean} [safeLoad=false] If a plugin with that name has already been loaded, returns false and does not overwrite it.
     * @returns {InstanceType<T>}
     */
    loadPlugin(plugin, name, safeLoad = false) {
        name ??= plugin?.name ?? plugin?.constructor?.name
        if (
            (!name || !plugin) || (safeLoad && this.plugins[name] !== undefined)
        ) return false

        if (typeof plugin === 'function') {
            try {
                plugin = new plugin(this)
            } catch (e) {
                throw new PluginError(`Failed to load plugin ${name}: ${e.message}`)
            }
        }
        if (plugin?.injector && typeof plugin.injector === 'function') {
            try {
                plugin.injector(this)
            } catch (e) {
                throw new PluginError(`Failed to run plugin injector ${name}: ${e.message}`)
            }
        }

        this.unloadPlugin(plugin, name)
        this.plugins[name] = plugin
        return plugin
    }

    /**
     * Loads multiple plugins into the BedrockPlugins instance.
     * @param {Record<string, any>|Array<any>} plugins - An object with plugin names as keys and plugin instances as values, or an array of plugin instances.
     */
    loadPlugins(plugins) {
        if (plugins.constructor === Object) {
            for (const name in plugins) {
                this.loadPlugin(plugins[name], name)
            }
        }
        else if (Array.isArray(plugins)) {
            for (const plugin of plugins) {
                this.loadPlugin(plugin)
            }
        }
        else if (typeof plugins == "object" || typeof plugins == "function") this.loadPlugin(plugins)
        else throw new TypeError(`Expected Object or Array, received: ${typeof plugins}`)
    }
}