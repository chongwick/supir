    c = Class.new
    10_000.times do
      cc = Class.new(c)
      100.times { Class.new(cc) }
    end
    assert(c.subclasses.size <= 10_000)
