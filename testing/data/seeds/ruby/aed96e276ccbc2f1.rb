      "\xff\xff\x00".unpack("r").should == [0x3fff]
      "\x80\x80\x01".unpack("r").should == [0x4000]
      "\x81\x80\x7f".unpack("r").should == [-0x3fff]
      "\x80\x80\x7f".unpack("r").should == [-0x4000]
