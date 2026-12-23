      "\x01\x02".unpack("R*").should == [1, 2]
      "\x7f\x80\x01".unpack("R*").should == [127, 128]
