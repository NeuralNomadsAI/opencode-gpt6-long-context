# OpenCode GPT-6 long context

Lets OpenCode use the full 1M-token context of OpenAI's GPT-6 models.

For every `openai` model whose ID starts with `gpt-6`, it sets:

| Limit | Tokens |
| --- | --- |
| Context | 1,000,000 |
| Input | 872,000 |
| Output | 128,000 |

Other providers and models are left unchanged.

## Install

Requires OpenCode >=2.3.0.

Add to `opencode.json`, preserving any existing plugin entries:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "plugins": ["git+https://github.com/NeuralNomadsAI/opencode-gpt6-long-context.git"]
}
```

In CodeNomad, open **Plugins**, add that same Git source, and choose the
Global or Project scope. OpenCode reloads the configuration automatically.

Disable from the Plugins page, or append `"-gpt6-long-context"` after its
source in `plugins`.