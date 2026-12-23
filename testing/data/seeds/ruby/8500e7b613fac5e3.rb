    s = "foo"
    s.scan(/./) {}.should.equal?(s)
    s.scan(/roar/) {}.should.equal?(s)
