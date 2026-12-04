import { EventEmitter } from 'node:events'

class NullEmitter extends EventEmitter {
    emit() { return false }
    on() { return this }
    addListener() { return this }
    once() { return this }
    prependListener() { return this }
    prependOnceListener() { return this }
}

export const nullEmitter = Object.freeze(new NullEmitter())

/**
 * @template {Record<PropertyKey, PropertyKey>} T
 * @param {T} obj
 * @returns {{ [K in keyof T as T[K]]: K }}
 */
export function reverseObject(obj) {
    return Object.fromEntries(Object.entries(obj).map((v) => [v[1], v[0]]))
}

export function hasData(obj) {
    if (obj === undefined) return false
    for (const _ in obj) { return true }
    return false
}

export function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms))
}

export function showValue(val) {
    const name = (obj) => `${obj?.name ?? obj?.constructor.name  ?? "unknown"}`
    let text = `${val}`

    if (val === null || val === undefined) return text
    if (typeof val == "object" && val.constructor === Object) {
        text = JSON.stringify(val, (_, v) => {
            const type = typeof v
            if (type == "bigint") return v.toString()
            if (typeof v == "object" && v !== null && (v.constructor !== Object && !Array.isArray(v))) return name(v) 
            return v
        })
    }

    return `${name(val)}(${text})`
}

export function recurseUpdate(target, source) {
    for (const key in source) {
        const value = source[key]
        const current = target[key]

        if (value?.constructor === Object) {
            recurseUpdate(
                current?.constructor === Object ? current : (target[key] = {}),
                value
            )
            continue
        }

        target[key] = value
    }
}