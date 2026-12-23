      a = "aßet"
      a.upcase!(:ascii)
      a.should == "AßET"
