# tailwind-token-bridge

Convert between DTCG design tokens (W3C standard) and Tailwind CSS config. Bidirectional.

## Usage

### DTCG → Tailwind

```bash
# Generate a Tailwind config from your DTCG tokens
npx tailwind-token-bridge generate --input tokens.json -o tailwind.config.js
```

### Tailwind → DTCG

```bash
# Extract DTCG tokens from your existing Tailwind config
npx tailwind-token-bridge extract --input tailwind.config.js -o tokens.json
```

## What It Converts

| DTCG Token | Tailwind Config |
|---|---|
| `color.*` | `theme.colors` |
| `spacing.*` | `theme.spacing` |
| `borderRadius.*` | `theme.borderRadius` |
| `typography.*.fontFamily` | `theme.fontFamily` |
| `typography.*.fontSize` | `theme.fontSize` |

## Example

**Input (tokens.json):**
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

**Output (tailwind.config.js):**
```js
export default {
  theme: {
    colors: { primary: "#3B82F6" },
    spacing: { md: "16px" },
  },
};
```

## License

MIT
