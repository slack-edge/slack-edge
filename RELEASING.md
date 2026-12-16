# Releasing

Merging a `version X.Y.Z` pull request releases `slack-edge`. Nobody needs to run `npm publish` or enter a one-time password.

## Steps

1. **Bump the version** on a branch off `main`. This updates `package.json` and `package-lock.json`:
   ```sh
   npm version X.Y.Z --no-git-tag-version
   ```
2. **Open a PR titled `version X.Y.Z`** and merge it once CI is green.

The [Release workflow](.github/workflows/release.yml) then:

- reruns the build and tests
- publishes to npm with a provenance attestation
- tags the commit `vX.Y.Z`
- creates a GitHub release with notes generated from the merged PRs

It runs on every push to `main` and does nothing if `vX.Y.Z` is already tagged.

## One-time setup

The workflow uses npm [trusted publishing](https://docs.npmjs.com/trusted-publishers/), so there is no npm token in this repo. A maintainer of the npm package has to connect it once, with 2FA enabled on their account:

```sh
npm login
npm trust github slack-edge --file release.yml --repo slack-edge/slack-edge --allow-publish
```

Renaming `release.yml` breaks this connection until it is set up again.

## If a release fails

Fix the cause, then use **Re-run failed jobs** on the workflow run. A version that already reached npm is not published twice.

To publish by hand instead, run this from an up-to-date `main`:

```sh
npm login
npm publish
```

Then re-run the failed jobs to create the tag and GitHub release.

## Verifying the release

```sh
curl -s https://registry.npmjs.org/slack-edge | jq '."dist-tags".latest'
```

npm can take a few minutes to show a new version.
