export const users = {
  standard: {
    username: "standard_user",
    password: "secret_sauce",
    expected: "success",
  },
  locked: {
    username: "locked_out_user",
    password: "secret_sauce",
    expected: "error",
  },
  problem: {
    username: "problem_user",
    password: "secret_sauce",
    expected: "success",
  },
  glitch: {
    username: "performance_glitch_user",
    password: "secret_sauce",
    expected: "success",
  },
};