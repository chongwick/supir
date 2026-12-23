      a = "iß"
      a.upcase!(:lithuanian, :turkic)
      a.should == "İSS"
