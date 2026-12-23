      "ß".downcase.should == "ß"
      "ß".downcase(:fold).should == "ss"
