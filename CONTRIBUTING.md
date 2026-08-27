# Contributing to CheapData

Thank you for your interest in contributing to CheapData! We welcome contributions from everyone.

## How to Contribute

### Reporting Bugs
1. Check if the bug has already been reported in [Issues](https://github.com/klaic999juice/cheapdata/issues)
2. If not, create a new issue with:
   - Clear title and description
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots if applicable
   - Your environment details

### Suggesting Enhancements
1. Check the [Roadmap](README.md#roadmap) and existing issues
2. Create an issue describing:
   - The enhancement and use case
   - How it would benefit users
   - Possible implementation approach

### Submitting Pull Requests

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Make your changes following our code style
4. Write or update tests as needed
5. Commit with clear messages: `git commit -m "Add description of changes"`
6. Push to your fork: `git push origin feature/your-feature`
7. Open a Pull Request with:
   - Clear description of changes
   - Link to related issues
   - Screenshots for UI changes

## Development Setup

```bash
# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Run development server
npm run dev

# Run tests
npm test

# Run linter
npm run lint
```

## Code Style

- Use TypeScript
- Follow ESLint configuration
- Format code with Prettier: `npm run format`
- Write meaningful commit messages

## Testing

- Write tests for new features
- Ensure all tests pass: `npm test`
- Maintain code coverage above 80%

## Documentation

- Update README.md for user-facing changes
- Add comments for complex logic
- Update API documentation for backend changes

## Community Guidelines

- Be respectful and inclusive
- Provide constructive feedback
- Follow our [Code of Conduct](#code-of-conduct)

## Code of Conduct

- Be welcoming and supportive
- Respect different opinions and experiences
- Report harassment to maintainers
- Focus on what's best for the community

Thank you for helping make CheapData better! 🎉