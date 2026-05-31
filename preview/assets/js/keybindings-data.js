window.KEYBINDINGS = [
  /* ── general ── */
  { category: "general", key: "<Space>", desc: "Leader key" },
  { category: "general", key: "<Esc>", desc: "Clear search highlights" },
  { category: "general", key: "<C-s>", desc: "Save file" },
  { category: "general", key: "<C-c>", desc: "Copy whole file" },
  { category: "general", key: "<leader>n", desc: "Toggle absolute line numbers" },
  { category: "general", key: "<leader>rn", desc: "Toggle relative line numbers" },
  { category: "general", key: "<leader>ch", desc: "Open NvCheatsheet" },
  { category: "general", key: "<leader>/", desc: "Toggle comment (normal & visual)" },
  { category: "general", key: "<leader>fm", desc: "Format file (conform, LSP fallback)" },
  { category: "general", key: "<C-t>", desc: "Open NvChad menu (keyboard)" },
  { category: "general", key: "<RightMouse>", desc: "Open context menu (default / NvimTree)" },

  /* ── navigation ── */
  { category: "navigation", key: "j", desc: "Move down by visual line (gj)" },
  { category: "navigation", key: "k", desc: "Move up by visual line (gk)" },
  { category: "navigation", key: "<C-h>", desc: "TMUX pane left (overrides window left)" },
  { category: "navigation", key: "<C-j>", desc: "TMUX pane down (overrides window down)" },
  { category: "navigation", key: "<C-k>", desc: "TMUX pane up (overrides window up)" },
  { category: "navigation", key: "<C-l>", desc: "TMUX pane right (overrides window right)" },
  { category: "navigation", key: "<C-n>", desc: "Toggle NvimTree" },
  { category: "navigation", key: "<leader>e", desc: "Focus NvimTree" },

  /* ── telescope ── */
  { category: "telescope", key: "<leader>ff", desc: "Find files" },
  { category: "telescope", key: "<leader>fa", desc: "Find all files (hidden, no ignore)" },
  { category: "telescope", key: "<leader>fw", desc: "Live grep" },
  { category: "telescope", key: "<leader>fb", desc: "Find buffers" },
  { category: "telescope", key: "<leader>fh", desc: "Help tags" },
  { category: "telescope", key: "<leader>fo", desc: "Old files" },
  { category: "telescope", key: "<leader>fz", desc: "Fuzzy find in current buffer" },
  { category: "telescope", key: "<leader>ma", desc: "Marks" },
  { category: "telescope", key: "<leader>cm", desc: "Git commits" },
  { category: "telescope", key: "<leader>gt", desc: "Git status" },
  { category: "telescope", key: "<leader>pt", desc: "Pick hidden terminal" },
  { category: "telescope", key: "<leader>th", desc: "NvChad themes picker" },

  /* ── lsp ── */
  { category: "lsp", key: "gd", desc: "Go to definition" },
  { category: "lsp", key: "gD", desc: "Go to declaration" },
  { category: "lsp", key: "<leader>D", desc: "Go to type definition" },
  { category: "lsp", key: "<leader>ra", desc: "NvRenamer (LSP rename UI)" },
  { category: "lsp", key: "<leader>wa", desc: "Add workspace folder" },
  { category: "lsp", key: "<leader>wr", desc: "Remove workspace folder" },
  { category: "lsp", key: "<leader>wl", desc: "List workspace folders" },
  { category: "lsp", key: "<leader>ds", desc: "Diagnostics → location list" },
  { category: "lsp", key: "<leader>lf", desc: "Floating diagnostic window" },
  { category: "lsp", key: "<leader>es", desc: "Elixir: run @spec codelens" },

  /* ── completion ── */
  { category: "completion", key: "<C-Space>", desc: "Trigger completion (insert)" },
  { category: "completion", key: "<C-n>", desc: "Next completion item (insert)" },
  { category: "completion", key: "<C-p>", desc: "Previous completion item (insert)" },
  { category: "completion", key: "<C-f>", desc: "Scroll docs down (insert)" },
  { category: "completion", key: "<C-d>", desc: "Scroll docs up (insert)" },
  { category: "completion", key: "<C-e>", desc: "Close completion menu (insert)" },
  { category: "completion", key: "<CR>", desc: "Confirm completion (insert)" },
  { category: "completion", key: "<Tab>", desc: "Next item / Luasnip expand (insert)" },
  { category: "completion", key: "<S-Tab>", desc: "Prev item / Luasnip jump back (insert)" },

  /* ── git ── */
  { category: "git", key: "<leader>ph", desc: "Gitsigns: preview hunk" },
  { category: "git", key: "<leader>bl", desc: "Gitsigns: blame line" },
  { category: "git", key: "<leader>tb", desc: "Gitsigns: toggle line blame" },
  { category: "git", key: "<leader>gd", desc: "Gitsigns: diff this" },
  { category: "git", key: "]h", desc: "Gitsigns: next hunk" },
  { category: "git", key: "[h", desc: "Gitsigns: previous hunk" },

  /* ── dap ── */
  { category: "dap", key: "<leader>db", desc: "Toggle breakpoint" },
  { category: "dap", key: "<leader>dus", desc: "Open DAP scopes sidebar" },
  { category: "dap", key: "<leader>dgt", desc: "Debug Go test (dap-go)" },
  { category: "dap", key: "<leader>dgl", desc: "Debug last Go test (dap-go)" },

  /* ── terminal ── */
  { category: "terminal", key: "<leader>h", desc: "New horizontal terminal" },
  { category: "terminal", key: "<leader>v", desc: "New vertical terminal" },
  { category: "terminal", key: "<leader>tt", desc: "Toggle horizontal terminal" },
  { category: "terminal", key: "<leader>tv", desc: "Toggle vertical terminal" },
  { category: "terminal", key: "<A-h>", desc: "Toggle horizontal terminal (alt)" },
  { category: "terminal", key: "<A-v>", desc: "Toggle vertical terminal (alt)" },
  { category: "terminal", key: "<A-i>", desc: "Toggle floating terminal" },
  { category: "terminal", key: "<C-x>", desc: "Exit terminal mode" },

  /* ── buffer ── */
  { category: "buffer", key: "<Tab>", desc: "Next buffer (tabufline)" },
  { category: "buffer", key: "<S-Tab>", desc: "Previous buffer (tabufline)" },
  { category: "buffer", key: "<leader>b", desc: "New empty buffer" },
  { category: "buffer", key: "<leader>x", desc: "Close buffer" },

  /* ── go ── */
  { category: "go", key: "<leader>gsj", desc: "Gopher: add json struct tags" },
  { category: "go", key: "<leader>gsy", desc: "Gopher: add yaml struct tags" },
  { category: "go", key: "<leader>xe", desc: "Emmet: wrap with abbreviation (Go/HTML)" },

  /* ── session ── */
  { category: "session", key: "<leader>qs", desc: "Persistence: restore session" },
  { category: "session", key: "<leader>ql", desc: "Persistence: restore last session" },
  { category: "session", key: "<leader>qd", desc: "Persistence: don't save current session" },

  /* ── ai ── */
  { category: "ai", key: "<leader>oa", desc: "OpenCode: ask (@this)" },
  { category: "ai", key: "<leader>os", desc: "OpenCode: select action" },
  { category: "ai", key: "<leader>ot", desc: "OpenCode: toggle panel" },
  { category: "ai", key: "<leader>oo", desc: "OpenCode: operator (add line)" },
  { category: "ai", key: "<S-C-u>", desc: "OpenCode: scroll session half page up" },
  { category: "ai", key: "<S-C-d>", desc: "OpenCode: scroll session half page down" },

  /* ── leetcode ── */
  { category: "leetcode", key: "<leader>lr", desc: "LeetCode: run tests" },
  { category: "leetcode", key: "<leader>ls", desc: "LeetCode: submit solution" },

  /* ── competitive ── */
  {
    category: "competitive",
    key: "<leader>cf",
    desc: "Create C++ problem folder (template.cpp, tests/input.txt, output.txt)",
  },

  /* ── whichkey ── */
  { category: "whichkey", key: "<leader>wK", desc: "WhichKey: show all keymaps" },
  { category: "whichkey", key: "<leader>wk", desc: "WhichKey: query lookup" },

  /* ── insert ── */
  { category: "insert", key: "<C-b>", desc: "Move to beginning of line" },
  { category: "insert", key: "<C-e>", desc: "Move to end of line" },
  { category: "insert", key: "<C-h>", desc: "Delete word backward (custom; overrides left arrow)" },
  { category: "insert", key: "<C-l>", desc: "Move right" },
  { category: "insert", key: "<C-j>", desc: "Move down" },
  { category: "insert", key: "<C-k>", desc: "Move up" },
];
