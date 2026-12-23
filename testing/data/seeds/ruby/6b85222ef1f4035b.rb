    m = Module.new
    module m::N; end
    m::N.should.instance_of?(Module)
