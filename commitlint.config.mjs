/** Conventional Commits: the type says which version to bump in a release (see README). */
const config = {
  extends: ["@commitlint/config-conventional"],
  // Commits written before the switch ("Feat : …", "Fix : …") still pass in CI.
  ignores: [(message) => /^(Feat|Fix|Chore|Docs) : /.test(message)],
}

export default config
