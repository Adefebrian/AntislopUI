# Publishing AntiSlopUI

Everything here is ready: a clean commit authored by Adefebrian, the `origin`
remote, a `v1.5.1` tag, and CI to auto-publish npm. You only run the steps below.

## 1. Push to GitHub (one-time auth needed)

Create an EMPTY repo at https://github.com/Adefebrian/AntislopUI (no README/license),
then:

```bash
git push -u origin main
git push origin v1.5.1
```

Authenticate with either:
- GitHub CLI: `gh auth login` (then push), or
- A Personal Access Token: when prompted for password, paste a PAT with `repo` scope.

## 2. Claude Code marketplace (works immediately after push)

```bash
claude plugin marketplace add Adefebrian/AntislopUI
claude plugin install antislopui@antislopui
```

## 3. npm / npx (two options)

Manual:
```bash
npm login
npm publish --access public
```

Automated (recommended): add an `NPM_TOKEN` secret in the GitHub repo
(Settings -> Secrets and variables -> Actions). Pushing the `v1.5.1` tag then
triggers `.github/workflows/publish.yml` to publish automatically. To release a
new version later: bump `version` in `package.json` and `plugins/antislopui/.claude-plugin/plugin.json`,
then `git tag vX.Y.Z && git push origin vX.Y.Z`.

After publish, anyone can run `npx antislopui install`.
