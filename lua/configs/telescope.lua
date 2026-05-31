-- Telescope find_files / live_grep ignores.
-- Uses `/.git/` (not `%.git`) so `.github/workflows` stays searchable.

local fd_excludes = {
  -- VCS (metadata only; .github is separate)
  ".git",

  -- JavaScript / TypeScript
  "node_modules",
  ".next",
  "dist",
  "build",
  ".turbo",
  ".parcel-cache",
  "coverage",
  ".nyc_output",
  ".output",
  ".svelte-kit",
  ".angular",
  ".vite",

  -- Python
  "__pycache__",
  ".venv",
  "venv",
  ".pytest_cache",
  ".mypy_cache",
  ".ruff_cache",
  ".tox",
  ".eggs",
  "*.egg-info",

  -- Go
  "vendor",

  -- C / C++
  "cmake-build-*",

  -- Elixir
  "_build",
  "deps",

  -- General build / cache
  ".cache",
  "out",
  "bin",
  "obj",
}

---@return string[]|nil
local function fd_find_command()
  if vim.fn.executable("fd") ~= 1 then
    return nil
  end
  local cmd = { "fd", "--type", "f", "--hidden" }
  for _, pattern in ipairs(fd_excludes) do
    cmd[#cmd + 1] = "--exclude"
    cmd[#cmd + 1] = pattern
  end
  return cmd
end

-- Lua patterns matched against full paths (see telescope.utils.is_path_hidden)
local file_ignore_patterns = {
  -- VCS internals (not .github)
  "/%.git/",
  "\\.git\\",

  -- JavaScript / TypeScript
  "node_modules",
  "/%.next/",
  "/dist/",
  "/build/",
  "/%.turbo/",
  "/%.parcel%-cache/",
  "/coverage/",
  "/%.nyc_output/",
  "/%.output/",
  "/%.svelte%-kit/",
  "/%.angular/",
  "/%.vite/",

  -- Python
  "__pycache__",
  "/%.venv/",
  "/venv/",
  "/%.pytest_cache/",
  "/%.mypy_cache/",
  "/%.ruff_cache/",
  "/%.tox/",
  "/%.eggs/",
  "%.egg%-info",

  -- Go
  "/vendor/",

  -- C / C++
  "cmake%-build%-",

  -- Elixir
  "/_build/",
  "/deps/",

  -- General
  "/%.cache/",
  "/out/",
  "/bin/",
  "/obj/",
}

local find_command = fd_find_command()

return {
  defaults = {
    file_ignore_patterns = file_ignore_patterns,
  },
  pickers = {
    find_files = find_command and { find_command = find_command } or {},
    live_grep = {
      -- Ripgrep already respects .gitignore; only strip VCS metadata (not .github).
      additional_args = function()
        return { "--glob", "!.git/**" }
      end,
    },
  },
}
