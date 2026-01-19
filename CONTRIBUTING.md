# Contributing to AI Website Builder

Thank you for your interest in contributing to AI Website Builder! This document provides guidelines and instructions for contributing to the project.

## Table of Contents

1. [Code of Conduct](#code-of-conduct)
2. [Getting Started](#getting-started)
3. [Development Setup](#development-setup)
4. [Project Structure](#project-structure)
5. [How to Contribute](#how-to-contribute)
6. [Coding Standards](#coding-standards)
7. [Testing](#testing)
8. [Pull Request Process](#pull-request-process)
9. [Adding New Features](#adding-new-features)

## Code of Conduct

This project and everyone participating in it is governed by our Code of Conduct. By participating, you are expected to uphold this code. Please be respectful, inclusive, and constructive in all interactions.

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm or yarn
- Git
- A code editor (VS Code recommended)

### Development Setup

1. Fork the repository on GitHub
2. Clone your fork locally:
   ```bash
   git clone https://github.com/your-username/ai-website-builder.git
   cd ai-website-builder
   ```

3. Add the upstream repository:
   ```bash
   git remote add upstream https://github.com/original-owner/ai-website-builder.git
   ```

4. Install dependencies:
   ```bash
   npm install
   ```

5. Create a `.env.local` file:
   ```bash
   cp .env.local.example .env.local
   ```
   Add your OpenAI API key to the `.env.local` file.

6. Start the development server:
   ```bash
   npm run dev
   ```

7. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
├── app/
│   ├── api/              # API routes
│   │   └── generate/     # AI code generation endpoint
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Main application page
├── components/
│   ├── editor/           # Editor-related components
│   ├── templates/        # Template selection components
│   └── ui/               # Reusable UI components
├── lib/
│   ├── frameworks.ts     # Framework templates and definitions
│   ├── integrations.ts   # Integration definitions
│   ├── store.ts          # Global state management
│   └── templates.ts      # Project templates
└── public/               # Static assets
```

## How to Contribute

### Reporting Bugs

1. Check if the bug has already been reported in [Issues](https://github.com/owner/repo/issues)
2. If not, create a new issue with:
   - Clear title and description
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots if applicable
   - Environment details (OS, browser, Node version)

### Suggesting Enhancements

1. Check existing issues and pull requests
2. Create a new issue with:
   - Clear title and description
   - Use case and benefits
   - Possible implementation approach
   - Examples or mockups if applicable

### Contributing Code

1. Find an issue to work on or create one
2. Comment on the issue to claim it
3. Create a feature branch:
   ```bash
   git checkout -b feature/your-feature-name
   ```

4. Make your changes following our [Coding Standards](#coding-standards)
5. Test your changes thoroughly
6. Commit your changes:
   ```bash
   git commit -m "Add: brief description of changes"
   ```

7. Push to your fork:
   ```bash
   git push origin feature/your-feature-name
   ```

8. Create a Pull Request

## Coding Standards

### TypeScript

- Use TypeScript for all new files
- Define proper types and interfaces
- Avoid using `any` type
- Use meaningful variable and function names

### React

- Use functional components with hooks
- Keep components small and focused
- Use proper prop types
- Follow React best practices

### Naming Conventions

- **Components**: PascalCase (e.g., `CodeEditor.tsx`)
- **Files**: camelCase or PascalCase
- **Functions**: camelCase (e.g., `handleSubmit`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `MAX_FILE_SIZE`)
- **Interfaces**: PascalCase with `I` prefix optional (e.g., `FileItem`)

### Code Style

- Use 2 spaces for indentation
- Use single quotes for strings
- Add semicolons
- Use trailing commas in objects and arrays
- Keep lines under 100 characters when possible

### Comments

- Write self-documenting code when possible
- Add comments for complex logic
- Use JSDoc for public APIs
- Document all component props

Example:
```typescript
/**
 * CodeEditor component for editing source code
 * @param value - The code content
 * @param onChange - Callback when code changes
 * @param language - Programming language for syntax highlighting
 */
export function CodeEditor({ value, onChange, language }: CodeEditorProps) {
  // Implementation
}
```

## Testing

### Running Tests

```bash
npm test
```

### Writing Tests

- Write tests for all new features
- Test edge cases and error conditions
- Aim for high code coverage
- Use descriptive test names

Example:
```typescript
describe('CodeEditor', () => {
  it('should render with initial value', () => {
    // Test implementation
  });

  it('should call onChange when code is edited', () => {
    // Test implementation
  });
});
```

## Pull Request Process

1. **Before Submitting**
   - Ensure your code follows our coding standards
   - Run `npm run build` to check for errors
   - Test your changes thoroughly
   - Update documentation if needed
   - Add tests for new features

2. **PR Description**
   - Use a clear, descriptive title
   - Reference related issues
   - Describe what changed and why
   - Include screenshots for UI changes
   - List any breaking changes

3. **Review Process**
   - Respond to feedback promptly
   - Make requested changes
   - Keep the PR focused and small
   - Squash commits if requested

4. **After Merge**
   - Delete your feature branch
   - Update your fork:
     ```bash
     git checkout main
     git pull upstream main
     git push origin main
     ```

## Adding New Features

### Adding a New Framework

1. Edit `lib/frameworks.ts`
2. Add framework definition:
   ```typescript
   {
     id: 'framework-id',
     name: 'Framework Name',
     description: 'Description',
     icon: '🎯',
     template: () => [
       {
         name: 'file.ext',
         language: 'language',
         content: 'file content'
       }
     ]
   }
   ```

### Adding a New Integration

1. Edit `lib/integrations.ts`
2. Add integration definition:
   ```typescript
   {
     id: 'service-id',
     name: 'Service Name',
     description: 'Description',
     icon: '🔌',
     category: 'category',
     code: (config) => `// Integration code`
   }
   ```

### Adding a New UI Component

1. Create component file in `components/ui/`
2. Follow existing component patterns
3. Add proper TypeScript types
4. Document props with JSDoc
5. Export from component file

### Adding Project Templates

1. Edit `lib/templates.ts`
2. Add template definition with files
3. Test template thoroughly
4. Update documentation

## Git Commit Messages

Follow conventional commits format:

- `feat: add new feature`
- `fix: fix bug in component`
- `docs: update README`
- `style: format code`
- `refactor: restructure component`
- `test: add tests`
- `chore: update dependencies`

Examples:
```
feat: add Vue.js framework support
fix: correct Monaco editor language detection
docs: update installation instructions
refactor: extract file tree logic to hook
```

## Review Checklist

Before submitting a PR, ensure:

- [ ] Code follows project style guide
- [ ] All tests pass
- [ ] New features have tests
- [ ] Documentation is updated
- [ ] No console errors or warnings
- [ ] Build succeeds
- [ ] Changes are focused and minimal
- [ ] Commit messages are clear
- [ ] PR description is complete

## Questions?

- Open a [Discussion](https://github.com/owner/repo/discussions)
- Join our [Discord](https://discord.gg/example)
- Email: support@example.com

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to AI Website Builder! 🎉
