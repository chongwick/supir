      a = ""
      a.strip!("-")
      a.should == ""

      a = "----"
      a.strip!("-")
      a.should == ""
