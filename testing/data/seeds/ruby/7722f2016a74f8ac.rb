    value = 1
    value.dup.should.equal?(value)

    subclass = Class.new(Numeric)
    value = subclass.new
    value.dup.should.equal?(value)
