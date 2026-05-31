return {
  formatters_by_ft = {
    go = { "gofumpt", "goimports_reviser", "golines" },
    python = { "black" },
    javascript = { "prettierd" },
    javascriptreact = { "prettierd" },
    typescript = { "prettierd" },
    typescriptreact = { "prettierd" },
    css = { "prettierd" },
    html = { "prettierd", "djlint" },
    markdown = { "prettierd" },
    c = { "clang-format" },
    cpp = { "clang-format" },
    elixir = { "mix" },
    eelixir = { "mix" },
    heex = { "mix" },
  },

  format_on_save = {
    timeout_ms = 500,
    lsp_fallback = true,
  },
}
