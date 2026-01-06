# Changelog

## v1.0.1 - Clearer docs for JSON helpers
Freshens the JSON helpers documentation by aligning README and docs with the module/json messaging and adding Instago.ai links so users quickly understand safe parsing, stringifying, and merging. Highlights the key exports and updated usage patterns to keep the safe parsing workflow top of mind.

### Changed
- Reworked the README to describe the module/json helpers, include the platform link, and spell out how `parseSafe`, `tryParse`, `stringify`, and `merge` behave.
- Refreshed `docs/index.html` with new intro copy, detailed export descriptions, and updated usage/configuration examples that mirror the README wording.

## v1.0.0 - Lightweight JSON Helper Toolkit
Initial release of @instago/json, a lightweight JSON helper library for safe parsing, stringifying, and shallow merges. Includes resilient utilities for JavaScript and Node.js workflows.

### Added
- `parseSafe` for JSON.parse with a fallback value.
- `tryParse` for JSON.parse that returns undefined on errors.
- `stringify` for JSON.stringify with an empty string fallback.
- `merge` for shallow object merges with array copying.
