## Coding style best practices

- **Consistent Naming Conventions**: Establish and follow naming conventions for variables, functions, classes, and files across the codebase
- **Automated Formatting**: Maintain consistent code style (indenting, line breaks, etc.) via auto-formatters and CI checks
- **Meaningful Names**: Choose descriptive names that reveal intent; avoid abbreviations and single-letter variables except in narrow contexts
- **Small, Focused Functions**: Keep functions small and focused on a single task for better readability and testability
- **Consistent Indentation**: Use consistent indentation (spaces or tabs) and configure your editor/linter to enforce it
- **No single-line control flow**: Do not write single-line control flow statements. Always use braces and multi-line blocks.
  - ❌ `if (condition) return;`
  - ✅
    ```ts
    if (condition) {
        return;
    }
    ```
  - Applies to `return`, `continue`, `break`, and other single-statement `if` bodies.
- **Remove Dead Code**: Delete unused code, commented-out blocks, and imports rather than leaving them as clutter
- **Backward compatibility only when required:** Unless specifically instructed otherwise, assume you do not need to write additional code logic to handle backward compatibility.
- **DRY Principle**: Avoid duplication by extracting common logic into reusable functions or modules
- **Single Responsibility Principle (SRP)**: A class, module, or function should have one and only one reason to change. Each unit of code must be responsible for exactly one well-defined task. By keeping responsibilities narrow and focused, the code becomes easier to understand, maintain, test, and extend.
- **Reasonable File Size**: Keep most source files roughly below ~300 lines. If a file grows beyond that, split it by responsibility into smaller, focused modules.
- **Function Length Guardrails**: Aim to keep functions under about 50 lines. When a function grows larger, look for opportunities to extract helper functions and reduce branching.
- **Limit Nesting Depth**: Avoid deeply nested conditionals and loops. Prefer early returns, guard clauses, and small helper functions to keep code flat and readable.
