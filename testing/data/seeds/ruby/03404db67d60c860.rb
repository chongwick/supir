      a = +"iß"
      a.capitalize!(:lithuanian, :turkic)
      a.should == "İß"
