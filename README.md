# Maintainer Inbox Firewall

A tiny GitHub Action that protects maintainers from inbox floods.

It labels incoming issues and pull requests when they:

- exceed a per-author daily rate limit
- look like duplicates of open items
- lack an AI-assistance disclosure (optional, for repos that require one)
- or pass all checks and are ready for review

No external services. No API keys beyond the built-in `GITHUB_TOKEN`. Rules are plain, explainable JavaScript you can read in one sitting.

## Usage

```yaml
name: Inbox Firewall
on:
  issues:
    types: [opened]
  pull_request_target:
    types: [opened]
permissions:
  issues: write
  pull-requests: write
jobs:
  firewall:
    runs-on: ubuntu-latest
    steps:
      - uses: Doooo4love/maintainer-inbox-firewall@v1
        with:
          github-token: ${{ secrets.GITHUB_TOKEN }}
          max-per-day: '3'
          require-ai-disclosure: 'false'
```

## Why

Maintainers drown in duplicate reports, drive-by PR floods, and undisclosed AI submissions that ignore repo policy. This action does the first pass so humans review what matters.

## License

MIT
