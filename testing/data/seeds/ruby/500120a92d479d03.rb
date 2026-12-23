      /\w+/.match("010").integer_at(0, 0).should == 010
      /\w+/.match("0x10").integer_at(0, 0).should == 0x10
      /\w+/.match("0d10").integer_at(0, 0).should == 0d10
      /\w+/.match("0o10").integer_at(0, 0).should == 0o10
      /\w+/.match("0b10").integer_at(0, 0).should == 0b10
