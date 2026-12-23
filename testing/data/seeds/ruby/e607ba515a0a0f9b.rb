    klass = Data.define(:x, :y)
    d = klass.new(1, 2)

    -> { d.deconstruct_keys('x') }.should.raise(TypeError, /expected Array or nil/)
    -> { d.deconstruct_keys(1)   }.should.raise(TypeError, /expected Array or nil/)
    -> { d.deconstruct_keys(:x)  }.should.raise(TypeError, /expected Array or nil/)
    -> { d.deconstruct_keys({})  }.should.raise(TypeError, /expected Array or nil/)
