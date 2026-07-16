# CI/CD Workflow

This project uses GitHub Actions for continuous integration.

The workflow runs when code is pushed or a pull request is created.

The pipeline:

1. Installs dependencies
2. Runs linting
3. Builds the frontend
4. Builds the backend
5. Runs tests where configured

This helps detect errors before changes are merged.