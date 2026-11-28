import { createReadStream, createWriteStream } from "node:fs"
import { readFile, writeFile } from "node:fs/promises";
import { PNG } from "pngjs"
import path from 'path';

export class BedrockSkin {
    static copyFrom(skin) {
        const newSkin = new BedrockSkin()
        const { skinData, skinId, skinName, capeData, capeId, skinPackId, color, verified, geometryData, geometryIdentifier } = skin
        newSkin.skinData = skinData
        newSkin.skinId = skinId
        newSkin.skinName = skinName
        newSkin.capeData = capeData
        newSkin.capeId = capeId
        newSkin.skinPackId = skinPackId
        newSkin.color = color
        newSkin.verified = verified
        newSkin.geometryData = geometryData
        newSkin.geometryIdentifier = geometryIdentifier

        return newSkin
    }

    verified = false
    #skinName = ''
    get skinName() { return this.#skinName ?? `skin.Custom.${this.skinId}` }
    set skinName(v) { this.#skinName = v }

    skinPackId = ''
    get fullSkinId() { return this.skinPackId ? `${this.skinPackId}.${this.skinId}` : this.skinId }
    set fullSkinId(v) {
        const [skinPackId, skinId] = v.split('.')
        this.skinId = skinId ?? skinPackId
        this.skinPackId = skinId ? skinPackId : ''
    }

    color = "#0"

    skinId = ''
    skinData = {
        width: 0,
        height: 0,
        data: Buffer.from([])
    }
    get hasSkinData() { return !!this.skinData.width }
    generateSkinId() { this.skinId = crypto.randomUUID() }

    capeId = ''
    capeData = {
        width: 0,
        height: 0,
        data: Buffer.from([])
    }
    get hasCapeData() { return !!this.capeData.width }
    generateCapeId() { this.capeId = crypto.randomUUID() }

    geometryData = undefined
    geometryIdentifier = ""

    /**
     * 
     * @param {string} skinPath 
     * @param {string} capePath 
     * @param {string} geometryPath 
     * @param {string} geometryIdentifier 
     */
    async load(skinPath, capePath, geometryPath, geometryIdentifier) {
        if (skinPath) await this.loadSkin(skinPath)
        if (capePath) await this.loadCape(capePath)
        if (geometryPath) await this.loadGeometry(geometryPath, geometryIdentifier)
    }

    async write(pathToWriteDir) {
        await this.writeSkin(pathToWriteDir)
        await this.writeCape(pathToWriteDir)
        await this.writeGeometry(pathToWriteDir)
    }


    async loadSkin(pathToImage, skinId = undefined) {
        this.skinData = await this.#imageToData(pathToImage)
        skinId ? this.skinId = skinId : this.generateSkinId()
    }
    async writeSkin(pathToWriteDir, fileName = undefined) {
        if (!this.hasSkinData) throw new Error(`Cannot write skin ${this.skinId} without SkinData!`)

        const filePath = path.join(pathToWriteDir, `${fileName ?? `${this.skinId}-skin`}.png`)
        await this.#dataToImage(filePath, this.skinData)
    }

    async loadCape(pathToImage, capeId = undefined) {
        this.capeData = await this.#imageToData(pathToImage)
        capeId ? this.capeId = capeId : this.generateCapeId()
    }
    async writeCape(pathToWriteDir, fileName = undefined) {
        if (!this.hasCapeData) throw new Error(`Cannot write cape ${this.capeId} without CapeData!`)

        const filePath = path.join(pathToWriteDir, `${fileName ?? `${this.capeId}-cape`}.png`)
        await this.#dataToImage(filePath, this.capeData)
    }

    async loadGeometry(pathToJSON, identifier) {
        const data = await readFile(pathToJSON, { encoding: 'utf8' })
        this.geometryData = JSON.parse(data)
        this.geometryIdentifier = identifier ?? ""
    }
    async writeGeometry(pathToWriteDir, fileName = undefined) {
        if (!this.geometryData) throw new Error(`Cannot write geometry ${this.skinId} without GeometryData!`)

        const filePath = path.join(pathToWriteDir, `${fileName ?? `${this.skinId}-geometry`}.json`)
        await writeFile(filePath, JSON.stringify(this.geometryData))
    }


    #imageToData(path) {
        return new Promise((resolve, reject) => {
            createReadStream(path)
                .pipe(new PNG())
                .on("parsed", function () {
                    const byteArray = Array.from(this.data)

                    resolve({
                        width: this.width,
                        height: this.height,
                        data: {
                            type: "Buffer",
                            data: byteArray
                        }
                    })
                })
                .on("error", (err) => {
                    reject(err)
                })
        })
    }
    #dataToImage(path, imageData) {
        return new Promise((resolve, reject) => {
            const { width, height, data } = imageData

            const png = new PNG({ width, height })

            const rawData = data && data.data ? data.data : data
            png.data = Buffer.from(rawData)

            png.pack()
                .pipe(createWriteStream(path))
                .on("finish", () => {
                    resolve(path)
                })
                .on("error", (err) => {
                    reject(err)
                })
        })
    }

}