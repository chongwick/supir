  eval("def deep_receiver(sym) = [#{'nil, ' * 32}sym.itself].last")
  deep_receiver(:sym).inspect
