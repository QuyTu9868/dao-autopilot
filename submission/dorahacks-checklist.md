# DoraHacks submission checklist

## Before opening the form
- Public repository (open source) with README and license
- Demo video under the hackathon limit, Public or Unlisted
- Live app link
- Square logo, 480x480
- Deployed contract addresses with network names
- Transaction hashes for the full loop (origin event to callback)
- Read the hackathon rules and judging criteria again (limits differ per event)

## Step 1: Create the Build
- Logo, name, brief description, tags
- Team members and team introduction
- Links: GitHub repo and demo video (required here), website, X, LinkedIn
- Contact info (organizers only)
- Description in Markdown: problem, how it works, key features, tech stack, hackathon requirements

## Step 2: Submit Build to the hackathon
- Select the Build and the track
- Organizer questions (different for every hackathon, open the form early to read them)
  - Reactive Omni asked: contract addresses (required), full-loop tx hashes (required), latency, first time with Reactive, hardest part, how you heard
- Looking for teammates
- Agree to the terms, Submit for Review

## Filling the form with browser automation (stop before Create and Submit)
- Step 1: hackathon page, Submit Build, click the "Select a Build" box or "Create new Build"
- Logo: upload to the hidden file input, do not click Upload Logo
- GitHub and Video buttons insert a template link with the placeholder selected: type only `owner/repo` and the video id
- Tags: the top row is single choice, extra dropdowns are optional
- Team Info button opens the "Introduce your team" field
- Description editor: send the Markdown as a synthetic `paste` event on `.main-markdown.edit-markdown`; headings, lists and tables render
- Step 2 can be prepared in a second tab so the unsaved Build draft stays open
- Leave to the owner: Contact Info, personal questions, agreement checkbox, Create, Submit for Review
