      a = "CÅR"
      a.downcase!(:ascii)
      a.should == "cÅr"
