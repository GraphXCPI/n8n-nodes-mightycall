# MightyCall Node

`MightyCall.node.ts` is the custom n8n node implementation for MightyCall.

| Field | Value |
| --- | --- |
| Display name | `MightyCall` |
| Internal name | `mightyCall` |
| Saved workflow type | `n8n-nodes-mightycall.mightyCall` |
| Declared versions | `[1, 2, 2.1, 3, 10]` |
| Credential type | `mightyCallApi` |
| Runtime entry | `dist/nodes/MightyCall.node.js` |

## File Role

The node source contains:

- n8n node metadata;
- resource and operation dropdowns;
- operation-specific UI fields;
- request construction and execution logic;
- error handling;
- compatibility metadata for saved workflows.

## Compatibility Warning

This file is a compatibility boundary for saved n8n workflows. Do not remove or rename the internal node name, credential type, declared support for `typeVersion: 10`, resource values, operation values, or parameter names without a migration plan.

Read these before editing:

- `../../README.md`
- `../../docs/BUILD_AND_RELEASE.md`
- `../../docs/WORKFLOW_COMPATIBILITY.md`

## Build

After editing this node, run:

```bash
npm run build
```

Commit matching `dist/` changes with runtime source changes.
