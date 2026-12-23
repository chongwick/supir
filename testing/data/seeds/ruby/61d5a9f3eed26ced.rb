      str = "abc"
      str[0...0] = ""
      str.should == "abc"
