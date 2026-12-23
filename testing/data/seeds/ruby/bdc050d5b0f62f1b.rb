      "".bit_count.should == 0
      "\x00".bit_count.should == 0
      "\xFF".bit_count.should == 8
      "\xAA\xF0".bit_count.should == 8
