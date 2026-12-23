      a = "aßet"
      a.swapcase!(:ascii)
      a.should == "AßET"
