      a = "aiS"
      a.swapcase!(:turkic, :lithuanian)
      a.should == "Aİs"
