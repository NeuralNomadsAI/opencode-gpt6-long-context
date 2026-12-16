# OpenCode GPT-6 long context

Lets OpenCode fill about 900k tokens of OpenAI's GPT-6 context before compacting.

For every `openai` model whose ID starts with `gpt-6`, it sets:

| Limit | Tokens |
| --- | --- |
| Context | 1,050,000 |
| Input | 1,000,000 |
| Output | 128,000 |

OpenCode compacts at its input limit minus a 10% reserve, so around 900k
tokens, still below the 922k input OpenAI accepts. Other providers and models
are left unchanged.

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

### ChatGPT sign-in

With a ChatGPT plan, OpenCode (since v2.2.0) caps these models at 272k input
(500k from GPT-6.1 Sol; Astra stays at 272k) to match Codex, and that cap
applies after this plugin. Disable it in `plugins` too:

```json
"plugins": [
  "git+https://github.com/NeuralNomadsAI/opencode-gpt6-long-context.git",
  "-opencode.provider.openai-context-caps"
]
```

Larger requests use more of your ChatGPT plan.
Disable from the Plugins page, or append `"-gpt6-long-context"` after its
source in `plugins`.