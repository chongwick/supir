    str = "foo"
    Hash.new(str).default.should.equal?(str)
