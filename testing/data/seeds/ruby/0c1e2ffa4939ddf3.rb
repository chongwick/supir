    obj = Object.new
    obj.freeze
    -> { def obj.foo; end }.should.raise(FrozenError)
