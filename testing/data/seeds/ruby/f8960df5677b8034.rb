    n = [ 65, 66, 67 ]
    buffer = " "*3
    result = n.pack("ccc", buffer: buffer)      #=> "ABC"
    result.should.equal?(buffer)
