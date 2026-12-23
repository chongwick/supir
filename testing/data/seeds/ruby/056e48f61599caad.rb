      a = "iß"
      a.upcase!(:lithuanian)
      a.should == "ISS"
