const theme = {
  color: "blue",
  size: 12,
} satisfies Record<string, string | number>;

console.log(theme.color.toUpperCase(), theme.size + 1);
