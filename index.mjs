// OpenCode compacts at its input limit minus a 10% reserve: a 1M input limit compacts around 900k tokens, still below
// the 922k input OpenAI accepts for GPT-6 models (context 1.05M, output 128k).
export default {
  id: "gpt6-long-context",

  async setup(ctx) {
    await ctx.model.transform((editor) => {
      for (const model of editor.list("openai")) {
        if (!model.id.startsWith("gpt-6")) continue

        editor.update(model.providerID, model.id, (draft) => {
          draft.limit.context = 1_050_000
          draft.limit.input = 1_000_000
          draft.limit.output = 128_000
        })
      }
    })
  },
}