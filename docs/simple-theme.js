import { ReflectionKind } from 'typedoc';
import { MarkdownPageEvent, MarkdownTheme, MarkdownThemeContext } from 'typedoc-plugin-markdown';

// A simple theme for `TypeDoc` && `jsdoc-to-markdown`
// It just reduces the number of headers and simplifies the type of documentation.

class CustomMarkdownTheme extends MarkdownTheme {
  getRenderContext(page) {
    return new CustomThemeContext(this, page, this.application.options);
  }
}

class CustomThemeContext extends MarkdownThemeContext {
  constructor(theme, page, options) {
    super(theme, page, options);

    ReflectionKind.pluralString = (kind) => {
      switch (kind) {
        case ReflectionKind.Parameter: return `!**Parameters**:`
        case ReflectionKind.TypeParameter: return `!**Type Parameters**:`
      }
    }

    const originalComment = this.partials.comment.bind(this)

    this.partials.comment = (model, opts) => {
      if (opts) opts.headingLevel = undefined
      const parsed = originalComment(model, opts)
      return parsed.replace(
        /^(\*\*[^*\n]+\*\*)\n\n(?!`)/gm,
        '$1: '
      )
    }

    const originalTypeDeclarationContainer = this.partials.typeDeclarationContainer.bind(this)

    this.partials.typeDeclarationContainer = (model, declaration, opts) => {
      let parsed = originalTypeDeclarationContainer(model, declaration, opts)
      parsed = parsed.replace(
        /^#{2,6}\s+([^*\n]+)/gm,
        `**$1**:`
      )
      if (parsed) parsed = `${parsed}\n`

      return parsed
    }

    this.partials.inheritance = (model, opts) => {
      if (!model.inheritedFrom) return '';

      const inheritedFrom = this.partials.someType(model.inheritedFrom);
      return `**Inherited from**: ${inheritedFrom}`;
    };

    this.partials.typeParametersList = (typeParameters, opts) => {
      if (!typeParameters?.length) return '';

      return typeParameters
        .map((tp) => {
          const name = tp.name;
          const constraint = tp.type ? ` extends ${this.partials.someType(tp.type)}` : '';
          const defaultType = tp.default ? ` = ${this.partials.someType(tp.default)}` : '';
          const desc = tp.comment ? this.partials.comment(tp.comment).trim() : '';

          return `- ${name}${constraint}${defaultType}${desc ? `: ${desc}` : ''}`;
        })
        .join('\n');
    };

    this.partials.parametersList = (parameters, opts) => {
      if (!parameters?.length) return '';

      return parameters
        .map((param) => {
          const name = param.name;
          const optional = param.flags?.isOptional ? '?' : '';
          const type = param.type ? this.partials.someType(param.type) : 'any';
          const desc = param.comment ? this.partials.comment(param.comment).trim() : '';
          return `- ${name}${optional} (${type})${desc ? `: ${desc}` : ''}`;
        })
        .join('\n');
    };

    this.partials.signatureReturns = (signature, opts) => {
      if (!signature.type) return '';

      const returnType = this.partials.someType(signature.type);
      const returnsTag = signature.comment?.blockTags?.find((t) => t.tag === '@returns');
      const description = returnsTag ? this.helpers.getCommentParts(returnsTag.content) : '';

      return `**Returns**: ${returnType}${description ? ` - ${description}` : description}`;
    };
  }
}

export function load(app) {
  app.renderer.defineTheme('simple-markdown', CustomMarkdownTheme);

  app.renderer.on(MarkdownPageEvent.END, (page) => {
    if (page.contents) {
      page.contents = page.contents
        .replace(/^#{2,6} !/gm, '')

      page.contents = page.contents.replace(/^#(#+ )/gm, '$1');
    }
  });
}
