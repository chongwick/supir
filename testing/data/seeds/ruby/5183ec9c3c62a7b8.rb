      str = "abc"
      str[1..1] = ""
      str.should == "ac"
