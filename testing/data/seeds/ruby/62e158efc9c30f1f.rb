      a = +"äöÜ"
      a.capitalize!
      a.should == "Äöü"
