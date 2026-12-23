    str = "abc\r\n".encode "utf-32be"
    str.chop!.should == "abc".encode("utf-32be")
