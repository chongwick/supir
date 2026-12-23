    a, b = Module.new, Module.new
    a::B = b
    b.name.should.end_with? '::B'
