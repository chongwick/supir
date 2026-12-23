    obj = BasicObject.new
    -> { Rational(obj) }.should.raise(TypeError)
