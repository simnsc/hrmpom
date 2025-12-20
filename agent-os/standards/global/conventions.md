## General development conventions

## Language conventions

- **Code + Docs language:** All code identifiers (files, folders, symbols), comments, commit messages, and documentation must be written in **English**.
- **App/UI language:** User-facing UI (labels, copy, route/tab names shown to users) is **German**.
- **Naming alignment:** Keep implementation naming English even when the product/domain language is German; translate only the UI strings.

- **Consistent Project Structure**: Organize files and directories in a predictable, logical structure that team members can navigate easily
- **Clear Documentation**: Maintain up-to-date README files with setup instructions, architecture overview, and contribution guidelines
- **Version Control Best Practices**: Use clear commit messages, feature branches, and meaningful pull/merge requests with descriptions
- **Environment Configuration**: Use environment variables for configuration; never commit secrets or API keys to version control
- **Dependency Management**: Keep dependencies up-to-date and minimal; document why major dependencies are used
- **Code Review Process**: Establish a consistent code review process with clear expectations for reviewers and authors
- **Testing Requirements**: Define what level of testing is required before merging (unit tests, integration tests, etc.)
- **Feature Flags**: Use feature flags for incomplete features rather than long-lived feature branches
- **Changelog Maintenance**: Keep a changelog or release notes to track significant changes and improvements
- **File and Folder Naming**: Use language-appropriate naming conventions (e.g., Angular `user-profile.ts`, general folders `kebab-case`) and keep names aligned with the domain language.
- **Module Boundaries**: Group code by feature or domain where possible and avoid cross-feature imports that break clear boundaries. When a module becomes a “grab bag” of unrelated utilities, split it into more focused modules.
