    m = Module.new
    m::N = Module.new
    m::N.name.should.end_with? '::N'
