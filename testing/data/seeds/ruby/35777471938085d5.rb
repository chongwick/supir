      fail_proc = -> { raise "This shouldn't have been called" }
      [1, 2, 3].rfind(fail_proc) { |x| x == 3 }.should == 3
