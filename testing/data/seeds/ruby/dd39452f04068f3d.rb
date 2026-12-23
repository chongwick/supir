    buffer = ''.encode(Encoding::ISO_8859_1)
    [65, 66, 67].pack("ccc", buffer: buffer)
    buffer.encoding.should == Encoding::ISO_8859_1
