      fail_proc = -> { "cheeseburgers" }
      [1, 2, 3].rfind(fail_proc) { |x| false }.should == "cheeseburgers"
