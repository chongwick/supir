    obj = Object.new
    obj.freeze
    -> { ObjectSpace.undefine_finalizer(obj) }.should.raise(FrozenError)
