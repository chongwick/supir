      a = +"ßet"
      a.capitalize!(:ascii)
      a.should == "ßet"
