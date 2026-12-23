      fail_proc = -> { "cheeseburgers" }
      [1, 2, 3].find(fail_proc) { |x| false }.should == "cheeseburgers"
