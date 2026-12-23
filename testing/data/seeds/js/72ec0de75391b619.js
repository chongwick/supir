function getRuntimeFunctionCallCount(function_name) {
  const stats = __native_GetAndResetRuntimeCallStats();
  const lines = stats.split("\n");
  for (let i = 3; i < lines.length - 3; ++i) {
    const line = lines[i];
    const m = line.match(/(?<name>\S+)\s+\S+\s+\S+\s+(?<count>\S+)/);
    if (function_name == m.groups.name) {
      return m.groups.count;
    }
  }
  return 0;
}
