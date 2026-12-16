// OpenAI's GPT-6 models accept a 1M-token context; raise OpenCode's limits to match.
export default {
  id: "gpt6-long-context",

  async setup(ctx) {
    await ctx.model.transform((editor) => {
      for (const model of editor.list("openai")) {
        if (!model.id.startsWith("gpt-6")) continue

        editor.update(model.providerID, model.id, (draft) => {
          draft.limit.context = 1_000_000
          draft.limit.input = 872_000
          draft.limit.output = 128_000
        })
      }
    })
  },
}