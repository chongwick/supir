      "\xF0".bit_count(0, 4).should == 0
      "\xF0".bit_count(0, 4, lsb_first: false).should == 4
