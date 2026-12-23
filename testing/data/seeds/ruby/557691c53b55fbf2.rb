      fail_proc = -> { raise "This shouldn't have been called" }
      [1, 2, 3].find(fail_proc) { |x| x == 1 }.should == 1
