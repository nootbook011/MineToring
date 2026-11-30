export declare class BedrockAttributes {
    #private;
    static name: string;
    /** @type {{string: {min: number, max: number, value: number, modifiers: Array }}} */
    attributes: {
        string: {
            min: number;
            max: number;
            value: number;
            modifiers: any[];
        };
    };
    injector(entity: any): void;
    /**
     *
     * @param {[{name: string}]} attributes
     */
    update(attributes: [{
        name: string;
    }]): void;
    /**
    * Returns an object with the attribute names as keys and their values as values, it will remove the "minecraft:" prefix from the keys.
    */
    get object(): {};
    hasModifier(attributeName: any, modifierId: any): boolean;
    getAttribute(name: any): any;
    setAttribute(attribute: any): void;
    getValue(name: any): any;
    setValue(name: any, value: any): false | {
        string: {
            min: number;
            max: number;
            value: number;
            modifiers: any[];
        };
    };
}
//# sourceMappingURL=BedrockAttributes.d.ts.map