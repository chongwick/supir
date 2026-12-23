      [0x3fff].pack("r").should == "\xff\xff\x00"
      [0x4000].pack("r").should == "\x80\x80\x01"
