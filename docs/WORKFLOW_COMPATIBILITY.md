# Workflow Compatibility Contract

This node is used by existing n8n workflows. The compatibility contract is the set of values saved in workflow JSON plus the node metadata n8n uses to hydrate the editor.

## Stable Node Identity

| Surface | Current Value | Why It Matters |
| --- | --- | --- |
| Package name | `n8n-nodes-mightycall` | Part of the saved workflow node type. |
| Node internal name | `mightyCall` | Saved workflows use `n8n-nodes-mightycall.mightyCall`. |
| Display name | `MightyCall` | Editor-facing node name. |
| Credential name | `mightyCallApi` | Existing node credentials reference this credential type. |
| Declared versions | `[1, 2, 2.1, 3, 10]` | Live saved workflows include `typeVersion: 10`. |
| Subtitle | `={$parameter["operation"] + ": " + $parameter["resource"]}` | Editor-visible proof that saved resource and operation hydrate correctly. |

Do not rename these fields without an explicit migration plan.

## Saved Values Are Public API

n8n stores selected node options as plain values inside workflow JSON. For this node, the critical saved values are:

- `type`
- `typeVersion`
- `credentials`
- `parameters.resource`
- `parameters.operation`
- operation-specific parameter names
- expression strings that reference upstream or downstream node output

Changing a display name is usually safe. Changing a saved `value` is not safe.

## Resource Compatibility

Current resource values:

```text
call
contact
contactCenterContact
journal
voicemail
businessNumber
user
message
team
profile
ping
apiRequest
communication
interaction
```

Current operations by resource:

| Resource | Value | Operations |
| --- | --- | --- |
| Call | `call` | getAll, getActive, getById, make, hangUp |
| Contact | `contact` | getAll, getById, create, update, patch, delete, deleteBulk, getTags, getLimits, addChannel, updateChannel, patchChannel, deleteChannel, addTags |
| Contact Center Contact | `contactCenterContact` | getAll, getById, createBrief, createFull, update, patch, delete, import, exportCsv, searchAuto, deleteByTag, removeCrmInfo, deleteInternal, markMessagesRead, addChannel, updateChannel, patchChannel, deleteChannel |
| Journal | `journal` | getAll, getCount, getById, deleteMessages, addComment, deleteComment, deleteVoicemail, setWorkflowState, setFlags, removeFlags, getBlockListCount, getVipListCount, addToBlockList, removeFromBlockList, restoreMessage, getMessageAttachments |
| Voicemail | `voicemail` | getAll, get |
| Business Number | `businessNumber` | getAll, getWithOptions, get, delete |
| User | `user` | getStatus, setStatus, getInfo |
| Message | `message` | send, sendContactCenter, getAll |
| Team | `team` | get |
| Profile | `profile` | get, getByExtension, getStatus, setStatus |
| Ping | `ping` | ping |
| API Request | `apiRequest` | make |
| Communication (Contact Center Only) | `communication` | getAll, addComment, deleteComment, deleteVoicemails |
| Interaction (Contact Center Only) | `interaction` | getAll |

## Type Version Rules

This node currently declares:

```ts
version: [1, 2, 2.1, 3, 10]
```

Live workflow observation: 11 saved MightyCall nodes currently use typeVersion 10 in the live n8n database.

Treat `typeVersion` as public API. If a future change needs a new version, add support for old and new versions first, migrate saved workflows deliberately, then verify representative workflows in the editor.

## UI Compatibility

The editor must be part of validation. A workflow can pass database-level checks and still be visibly broken.

Check:

- node icon renders;
- subtitle shows the expected operation and resource;
- operation dropdown shows the expected selected operation;
- required fields hydrate with saved values;
- expressions are still present;
- no unknown-node or missing-credential state appears.

## Mutation Policy

Some operations write to external systems. Do not execute mutating workflows end-to-end during compatibility validation unless live writes are approved.

Use non-mutating checks first:

1. Static build.
2. Saved workflow row validation.
3. n8n logs.
4. Browser/editor hydration.
5. Read-only node execution only where the selected operation is safe.

## Service-Specific Guardrails

- Communication and Interaction are standard-host Contact Center feature routes in the current MightyCall Swagger. Do not force them onto `ccapi.mightycall.com` unless MightyCall publishes those routes for that host.
- `contactCenterContact` preserves the Swagger route casing split: standard credentials use `/contactCenter/contacts`, Contact Center credentials use `/contactcenter/contacts`.
- `message/getAll` is a compatibility operation for saved workflows and is implemented with the documented Journal request filters `type=Message` and `state=Message`.
- Legacy saved workflow parameters `contactData` and `filters.date_from` / `filters.date_to` are public API. Keep reading them even if newer UI fields are added.
- API Request appends the requested path under `/v4/api` and uses the same standard-vs-Contact-Center host selected by credentials.
- Several write operations mutate calls, contacts, messages, journal flags, and workflow state; validate editor hydration before live execution.

## Recovery Rule

If saved workflow parameters are corrupted, prefer restoring from workflow history or exported workflow JSON:

1. Back up current workflow rows or workflow JSON.
2. Find the latest known-good snapshot.
3. Patch only affected nodes.
4. Preserve node type, typeVersion, resource, operation, credentials, and expressions.
5. Restart n8n if the node package changed.
6. Validate in the browser editor.

Do not blindly overwrite workflow JSON or guess at parameter values.
