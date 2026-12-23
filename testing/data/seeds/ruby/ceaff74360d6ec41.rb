    str = "  "
    str[1] = [0xB9].pack("C*")
    str.encoding.should == Encoding::ASCII_8BIT
