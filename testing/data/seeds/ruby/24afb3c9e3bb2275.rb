      a = "İS"
      a.downcase!(:lithuanian, :turkic)
      a.should == "is"
