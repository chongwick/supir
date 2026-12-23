  x = nil
  eval "a = [#{(1..10_000).map{'x'}.join(", ")}]"
  :ok
