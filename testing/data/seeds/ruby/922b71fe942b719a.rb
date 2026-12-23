      a = +"iß"
      a.capitalize!(:lithuanian)
      a.should == "Iß"
