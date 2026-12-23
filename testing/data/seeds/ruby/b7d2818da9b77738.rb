      data = "\xFF\x00\xF0"
      data.bit_count(16, 100).should == 4
      data.bit_count(100, 8).should == 0
