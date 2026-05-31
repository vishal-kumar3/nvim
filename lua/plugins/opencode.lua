-- OpenCode + Cursor: set CURSOR_API_KEY in your environment (Cursor dashboard → Integrations → User API Keys).
-- Install the OpenCode CLI (e.g. `npm i -g opencode-ai`), then configure ~/.config/opencode/opencode.json
-- with a Cursor provider (e.g. cursor-oauth-opencode or opencode-cursor) — see those projects' READMEs.
-- opencode.nvim talks to the OpenCode server (`opencode --port`); auth uses CURSOR_API_KEY via OpenCode, not this file.
return {
  "nickjvandyke/opencode.nvim",
  lazy = false,
  version = "*",
  dependencies = {
    {
      "folke/snacks.nvim",
      optional = true,
      opts = {
        input = {},
        picker = {
          actions = {
            opencode_send = function(...)
              return require("opencode").snacks_picker_send(...)
            end,
          },
          win = {
            input = {
              keys = {
                ["<a-a>"] = { "opencode_send", mode = { "n", "i" } },
              },
            },
          },
        },
      },
    },
  },
  config = function()
    ---@type opencode.Opts
    vim.g.opencode_opts = {
      lsp = { enabled = true },
    }

    vim.o.autoread = true

    local ask = function()
      require("opencode").ask("@this: ", { submit = true })
    end
    local select = function()
      require("opencode").select()
    end

    vim.keymap.set({ "n", "x" }, "<leader>oa", ask, { desc = "OpenCode ask" })
    vim.keymap.set({ "n", "x" }, "<leader>os", select, { desc = "OpenCode select" })
    vim.keymap.set("n", "<leader>ot", function()
      require("opencode").toggle()
    end, { desc = "OpenCode toggle" })

    vim.keymap.set({ "n", "x" }, "<leader>oo", function()
      return require("opencode").operator "@this " .. "_"
    end, { desc = "OpenCode add line", expr = true })

    vim.keymap.set("n", "<S-C-u>", function()
      require("opencode").command "session.half.page.up"
    end, { desc = "OpenCode scroll up" })
    vim.keymap.set("n", "<S-C-d>", function()
      require("opencode").command "session.half.page.down"
    end, { desc = "OpenCode scroll down" })
  end,
}
