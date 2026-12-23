eval(`
  eval("");
  (function f() {
    // This undefined should always be known to be the global undefined value,
    // even though there is a sloppy eval call inside the top eval scope.
    return undefined;
  })();
`);

// The above logic should work through multiple layers of eval nesting.
eval(`
  eval(\`
    eval(\\\`
      eval("");
      (function f() {
        return undefined;
      })();
    \\\`);
  \`);
`);
