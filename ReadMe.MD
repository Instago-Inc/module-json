# module/json - V8 module

This module provides small, reliable JSON helpers meant to keep workflows steady when inputs are messy or unknown. It focuses on safe parsing and light object merging without forcing strict error handling.

Learn more about the platform at https://instago.ai.

## Technical reference

Exports:
- `parseSafe(str, fallback)` – Parses JSON with a fallback value (defaults to `null`).
- `stringify(obj)` – Serializes JSON, returning an empty string on failure.
- `tryParse(str)` – Parses JSON, returning `undefined` on failure.
- `merge(target, source)` – Shallow merge; arrays are copied, objects are merged by key.

Usage:
```js
const json = require('json@latest');

const value = json.parseSafe('{"a":1}', null);
const merged = json.merge({ a: 1 }, { b: 2 });
```

Configuration:
- No required or optional environment keys.

Examples:
```js
const json = require('json@latest');

const parsed = json.tryParse('{"ok":true}');
const fallback = json.parseSafe('bad json', { ok: false });
const payload = json.stringify({ id: 123 });
```
