vim.g.base46_cache = vim.fn.stdpath "data" .. "/nvchad/base46/"
vim.g.mapleader = " "

-- bootstrap lazy and all plugins
local lazypath = vim.fn.stdpath "data" .. "/lazy/lazy.nvim"

if not vim.uv.fs_stat(lazypath) then
  local repo = "https://github.com/folke/lazy.nvim.git"
  vim.fn.system { "git", "clone", "--filter=blob:none", repo, "--branch=stable", lazypath }
end

vim.opt.rtp:prepend(lazypath)

local lazy_config = require "configs.lazy"

local data_path = vim.fn.stdpath "data"
for _, plugin in ipairs { "base46", "ui", "plenary.nvim" } do
  local plugin_path = data_path .. "/lazy/" .. plugin
  if vim.uv.fs_stat(plugin_path) then
    vim.opt.rtp:append(plugin_path)
  end
end

if not vim.uv.fs_stat(vim.g.base46_cache .. "defaults") then
  pcall(function()
    require("base46").load_all_highlights()
  end)
end

-- load plugins
require("lazy").setup({
  {
    "NvChad/NvChad",
    lazy = false,
    branch = "v2.5",
    import = "nvchad.plugins",
  },

  { import = "plugins" },
}, lazy_config)

-- load theme
dofile(vim.g.base46_cache .. "defaults")
dofile(vim.g.base46_cache .. "statusline")

require "options"
require "nvchad.autocmds"

vim.schedule(function()
  require "mappings"
end)

vim.cmd [[
  highlight LineNr ctermfg=grey guifg=#aaaaaa
  highlight CursorLineNr ctermfg=white guifg=white gui=bold cterm=bold
]]
