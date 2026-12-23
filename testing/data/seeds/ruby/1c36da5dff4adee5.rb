    m = Module.new
    c = Class.new { prepend(m) }
    c.dup.new.should.is_a?(m)
