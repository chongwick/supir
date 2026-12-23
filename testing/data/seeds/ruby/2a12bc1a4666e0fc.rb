      th = Thread.new {}
      th.join
      -> {
        th.fetch(:cat, false) { true }.should == true
      }.should complain(/warning: block supersedes default value argument/)
