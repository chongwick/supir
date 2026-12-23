    s = "hello"
    s.bytesplice(2..2, "xyz", 1..2).should.equal?(s)
    s.should.eql?("heyzlo")
