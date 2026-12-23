  port = Ractor::Port.new
  r = Ractor.new(port) do |port|
    k = Class.new
    k.const_set(:X, [1, 2, 3])
    m = Module.new
    m.const_set(:K, k)
    m.module_eval("def self.rd = K::X")
    m.rd                       # the owner fills the cache
    port << m
    Ractor.receive
  end
  m = port.receive
  res = begin
    m.rd
    'no error'
  rescue Ractor::IsolationError
    'Ractor::IsolationError'
  end
  r << nil
  r.join
  res
