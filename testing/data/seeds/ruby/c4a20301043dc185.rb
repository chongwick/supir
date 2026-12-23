      [-0x3fff].pack("r").should == "\x81\x80\x7f"
      [-0x4000].pack("r").should == "\x80\x80\x7f"
