      a = "İ"
      a.downcase!(:turkic)
      a.should == "i"
