return {
  "nvim-telescope/telescope.nvim",
  opts = function(_, opts)
    local user = require "configs.telescope"
    return vim.tbl_deep_extend("force", opts, user)
  end,
}
