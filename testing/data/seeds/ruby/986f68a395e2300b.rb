    m = Module.new
    c = Class.new { prepend(m) }
    c.new.should.is_a?(m)
