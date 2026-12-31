# companion-module-panasonic-lumix

Bitfocus Companion module. Controls Panasonic Lumix cameras over Wi-Fi.

See [HELP.md](./companion/HELP.md), [CHANGELOG.md](./companion/CHANGELOG.md) and [LICENSE](./LICENSE).

## Development

Requires Node.js 26 and Yarn 4 (via corepack).

```sh
yarn install
yarn format    # prettier
yarn test
yarn package   # build the module package
```

## Protocol

There is no public documentation. These projects are the references:

- [njfdev/liblumix](https://github.com/njfdev/liblumix), tested on an S5IIX: discovery, access, session header and settings.
- [totoantibes/LumixCameraAscomDriver](https://github.com/totoantibes/LumixCameraAscomDriver), tested on older cameras: `cam.cgi` commands.

Those projects poll `getstate`. That caused errors and disconnections in tests for this module, so it reads the ISO value instead.
