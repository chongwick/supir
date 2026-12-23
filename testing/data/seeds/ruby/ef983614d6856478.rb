  a = 42
  b = "ok".freeze
  r = Ractor.new do
    [a, b]
  end
  r.value
