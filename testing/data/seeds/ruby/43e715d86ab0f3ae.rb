    obj = BasicObject.new; def obj.to_r; 1 end
    -> { Rational(obj) }.should.raise(TypeError)
