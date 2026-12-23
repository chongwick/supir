    n = [ 65, 66, 67 ] # result without buffer is "ABC"

    buffer = +""
    n.pack("ccc", buffer: buffer).should == "ABC"

    buffer = +"123"
    n.pack("ccc", buffer: buffer).should == "123ABC"

    buffer = +"12345"
    n.pack("ccc", buffer: buffer).should == "12345ABC"
