const r = RegExp(("()?").repeat(32767));
assertThrows(() => ("").match(/(?:(?=g)).{2147483648,}/ + r));
assertThrows(() => ("").match(/(?:(?=g)).{2147483648,}/ + r));
