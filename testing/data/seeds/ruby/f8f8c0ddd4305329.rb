      values = [0, 1, 127, 128, 0x3fff, 0x4000, 0xffffffff, 0x100000000]
      values.pack("R*").unpack("R*").should == values
