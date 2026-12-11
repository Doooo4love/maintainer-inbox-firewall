# Maintainer Inbox Firewall

I got tired of opening my notifications to five copies of the same bug report and a pile of drive-by PRs from people who never came back. So I made this.

It's a small GitHub Action that labels new issues and PRs before a human has to look at them:

- `rate-limited` when someone opens more than a few in a day
- `possible-duplicate` when the title looks a lot like something already open
- `needs-ai-disclosure` if your repo asks people to say when AI helped and they didn't (off by default)
- `ready-for-review` when none of that applies

That's it. It never closes anything, never comments, and doesn't call any outside service. The rules are plain JavaScript in `src/rules.js` if you want to see exactly what it does, which you probably should before trusting it with your repo.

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

The daily limit is per author, not per repo, so one enthusiastic person can't trip it for everyone else. If three a day feels strict for your project, bump it up. I run mine a bit higher.

## A few honest notes

The duplicate check is just title similarity. It will miss duplicates written differently and occasionally flag things that aren't duplicates. That's why it only adds a label. I'd rather have a maintainer glance at a false alarm than have a bot close a real report.

Same idea with the AI disclosure check: it looks for a mention in the body, nothing clever. If your policy is stricter than that, this won't enforce it for you.

Bug reports and PRs welcome. If it labels something wrong in your repo, an example helps more than a description.

## License

MIT
