    a = []
    b = a
    (a << 1).should.equal?(b)
    (a << 2 << 3).should.equal?(b)
