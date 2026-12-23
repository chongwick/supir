      times = 0
      fail_proc = -> { times += 1; raise if times > 1; "cheeseburgers" }
      [1, 2, 3].rfind(fail_proc) { |x| false }.should == "cheeseburgers"
