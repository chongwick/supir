      fail_proc = -> { "yay" }
      [].find(fail_proc) { |x| true }.should == "yay"
