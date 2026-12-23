    value = 1
    value.clone.should.equal?(value)

    subclass = Class.new(Numeric)
    value = subclass.new
    value.clone.should.equal?(value)
