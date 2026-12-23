    struct = Struct.new(:x, :y)
    s = struct.new(1, 2)

    -> { s.deconstruct_keys('x') }.should.raise(TypeError, /expected Array or nil/)
    -> { s.deconstruct_keys(1)   }.should.raise(TypeError, /expected Array or nil/)
    -> { s.deconstruct_keys(:x)  }.should.raise(TypeError, /expected Array or nil/)
    -> { s.deconstruct_keys({})  }.should.raise(TypeError, /expected Array or nil/)
