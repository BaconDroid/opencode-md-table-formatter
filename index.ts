import { Plugin } from "@opencode/plugin"

export { formatMarkdownTables } from "./table-formatter.ts"

/**
 * Appended to the model's system instructions on every request.
 *
 * OpenCode 2 has no hook that rewrites completed assistant text, so this
 * instruction is the only mechanism left for the plugin: the model aligns the
 * tables it emits instead of the plugin aligning them afterwards. It is paid
 * for on every request, so it stays a single compact line.
 */
export const TABLE_INSTRUCTION =
  "Markdown tables: pad every cell to its column display width (CJK and emoji count as 2), honor :---, :--: and ---:, keep separator dashes at full width, escape literal pipes as \\|."

export default Plugin.define({
  id: "md-table-formatter",
  async setup(ctx) {
    await ctx.session.hook("context", (event) => {
      event.system.push({ type: "text", text: TABLE_INSTRUCTION })
    })
  },
})
