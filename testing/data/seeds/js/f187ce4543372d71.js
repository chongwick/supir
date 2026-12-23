const re = new RegExp("(a)\\1" + "b".repeat(32767));
try { "".match(re); } catch {}
