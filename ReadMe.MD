# @instago/json

Small set of JSON helpers to safely parse, stringify, and merge data without crashing your workflow.

- Version: 1.0.0
- Entry: index.js
- Exports: `{ parseSafe, stringify, tryParse, merge }`
- Dependencies: none

## API
- `parseSafe(str, fallback)` – JSON.parse with fallback (default null).
- `tryParse(str)` – JSON.parse, returns `undefined` on error.
- `stringify(obj)` – JSON.stringify with empty string fallback on error.
- `merge(target, source)` – shallow merge objects (arrays copied).

## Example
```js
const j = require('json@1.0.0');

const val = j.parseSafe('{"a":1}', null);
const merged = j.merge({ a: 1 }, { b: 2 });
```

## Notes
- Pure JS; intended for resilience over strictness.
