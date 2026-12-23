Object.defineProperty(Object.prototype, "reloc_info_total_size", {
  set: getV8Statistics,
});
getV8Statistics();
