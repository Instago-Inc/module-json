# Changelog

## v1.0.0 - Lightweight JSON Helper Toolkit
Initial release of @instago/json, a lightweight JSON helper library for safe parsing, stringifying, and shallow merges. Includes resilient utilities for JavaScript and Node.js workflows.

### Added
- parseSafe for JSON.parse with a fallback value.
- tryParse for JSON.parse that returns undefined on errors.
- stringify for JSON.stringify with an empty string fallback.
- merge for shallow object merges with array copying.
