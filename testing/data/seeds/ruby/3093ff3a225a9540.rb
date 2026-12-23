      a = "iS"
      a.swapcase!(:lithuanian, :turkic)
      a.should == "İs"
