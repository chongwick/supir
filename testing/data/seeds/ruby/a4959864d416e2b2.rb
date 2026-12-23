    a, b = Module.new, Module.new
    a.const_set :B, b
    b.name.should.end_with? '::B'
