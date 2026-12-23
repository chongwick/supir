      a = +"iSa"
      a.capitalize!(:turkic, :lithuanian)
      a.should == "İsa"
