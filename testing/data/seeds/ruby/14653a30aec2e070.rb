    s = "hello"
    s.bytesplice(2, 1, "xxx", 1, 2).should.equal?(s)
    s.should.eql?("hexxlo")
