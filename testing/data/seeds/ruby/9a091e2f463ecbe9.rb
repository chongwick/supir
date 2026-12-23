      data = "\xFF\x00\xF0"
      data.bit_count(0, 8).should == 8
      data.bit_count(8, 8).should == 0
      data.bit_count(4, 8).should == 4
