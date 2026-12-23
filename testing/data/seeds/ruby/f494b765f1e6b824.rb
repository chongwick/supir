    o = Object.new
    FrozenError.new("msg", receiver: o).receiver.should.equal?(o)
