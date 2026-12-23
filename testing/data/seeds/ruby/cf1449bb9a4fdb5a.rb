      fail_proc = -> { "yay" }
      [].rfind(fail_proc) { |x| true }.should == "yay"
