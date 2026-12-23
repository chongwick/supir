      [1, 2].pack("R*").should == "\x01\x02"
      [127, 128].pack("R*").should == "\x7f\x80\x01"
