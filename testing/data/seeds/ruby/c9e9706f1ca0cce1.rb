    [1].each {|;glark|
      [1].each {
        defined?(glark).should_not == nil
        glark = 1
      }
      glark.should == 1
    }
