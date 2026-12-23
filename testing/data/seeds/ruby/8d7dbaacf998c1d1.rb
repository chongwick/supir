      a = "i"
      a.upcase!(:turkic, :lithuanian)
      a.should == "İ"
