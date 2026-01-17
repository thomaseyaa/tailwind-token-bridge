# tailwind-token-bridge

Generate a [Tailwind CSS](https://tailwindcss.com) config from
[DTCG](https://design-tokens.github.io/community-group/format/) design tokens.

Status: early. One-way only — DTCG goes in, a `tailwind.config.js` comes out.

## Usage

```bash
npx tailwind-token-bridge --input tokens.json --output tailwind.config.js
```

If `--output` is omitted, the config is written to stdout.

## What it understands

| DTCG token group | Tailwind theme key |
|---|---|
| `color.*` (flat or nested) | `theme.colors` |
| `spacing.*` | `theme.spacing` |
| `borderRadius.*` | `theme.borderRadius` |
| `typography.*` (composite) | `theme.fontFamily` + `theme.fontSize` |

References (`{color.primary}`) are not resolved yet.

## Example

`tokens.json`:

```json
{
  "color": {
    "primary": { "$value": "#3B82F6", "$type": "color" }
  },
  "spacing": {
    "md": { "$value": "16px", "$type": "dimension" }
  }
}
```

Output:

```js
/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    colors: {
      "primary": "#3B82F6"
    },
    spacing: {
      "md": "16px"
    },
  },
};
```

## License

MIT
