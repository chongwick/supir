      a = "İ"
      a.downcase!(:turkic, :lithuanian)
      a.should == "i"
