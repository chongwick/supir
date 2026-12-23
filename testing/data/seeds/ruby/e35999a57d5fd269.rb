    m = Module.new
    Class.new { prepend(m) }.ancestors.should.include?(m)
