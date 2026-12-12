# Updating the upstream version

Upstream is the prebuilt image `ghcr.io/gregtwallace/certwarden`, pinned by tag.
Nothing is built from source, and there is no submodule.

## Determining the upstream version

The pin lives in `startos/manifest/index.ts`, as the `IMAGE` build arg at
`images['cert-warden'].source.dockerBuild.buildArgs.IMAGE`; the root `Dockerfile`
builds on it. The image tag is the release tag verbatim, in `vX.Y.Z` form.

Upstream marks every release a prerelease, so `gh release view` without a tag
finds no latest release. List the tags instead:

```bash
tag=$(gh release list -R gregtwallace/certwarden --limit 1 --json tagName -q '.[0].tagName')
```

The updater's `version.json` can lag the release tag. Read the config schema
version from the matching backend source:

```bash
curl -fsSL "https://raw.githubusercontent.com/gregtwallace/certwarden-backend/$tag/pkg/domain/app/app.go" \
  | grep '^const appConfigVersion = '
```

Confirm the tag is published for both architectures before pinning it:

```bash
docker manifest inspect "ghcr.io/gregtwallace/certwarden:$tag" \
  | jq -r '.manifests[].platform | "\(.os)/\(.architecture)"'
```

## Applying the bump

1. Set the `IMAGE` build arg in `startos/manifest/index.ts` to `ghcr.io/gregtwallace/certwarden:<tag>`.
2. Compare the tagged backend's `appConfigVersion` against the `config_version`
   default in `startos/fileModels/config.yaml.ts`. Cert Warden migrates existing
   versioned config files; change the default only when a fresh install needs
   a different value.
3. Bump the version in `startos/versions/current.ts` and write its release notes.
