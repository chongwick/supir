      str = "".b
      str.append_as_bytes("€")
      str.encoding.should == Encoding::BINARY
