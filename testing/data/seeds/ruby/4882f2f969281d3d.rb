    s = "abc"
    s.method(:upcase).receiver.should.equal?(s)
