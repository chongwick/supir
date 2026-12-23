      str = (+"\x00").force_encoding("US-ASCII")
      str.bitwise_not.encoding.should == Encoding::BINARY
