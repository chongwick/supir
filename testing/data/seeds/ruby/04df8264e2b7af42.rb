      fail_proc = -> { "cheeseburgers" }
      enum = [1, 2, 3].find(fail_proc)
      enum.each { |x| false }.should == "cheeseburgers"
