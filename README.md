# DDSR datasource for the Daanse board

The built bundle of a datasource type "DDSR": it reads the catalog of a DDSR
broker through a REST connection of the board. Written by CI, not by hand.

Add it to the `config.json` of a board:

```json
"extraBundles": {
  "manifests": ["https://vwfox.github.io/daanse_board_ddsr_bundle/manifest.json"],
  "allowedOrigins": ["https://vwfox.github.io"]
}
```

A board whose Content-Security-Policy allows scripts of its own origin only,
as the board's Docker image does, needs `manifest.json` and `index.js` on its
own server; `manifests` then names them there.
