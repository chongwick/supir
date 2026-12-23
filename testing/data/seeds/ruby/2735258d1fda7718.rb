      data = "\xFF\x00\xF0"
      data.bit_count(0..7).should == 8
      data.bit_count(8...16).should == 0
      data.bit_count(16..).should == 4
