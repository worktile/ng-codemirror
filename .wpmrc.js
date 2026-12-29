module.exports = {
  allowBranch: ["master", "12.*", "13.*"],
  bumpFiles: ["package.json", "src/package.json"],
  skip: {
    branch: true
  },
  hooks: {
    prerelease: "pnpm run build",
    prepublish: "pnpm run build",
  },
};
