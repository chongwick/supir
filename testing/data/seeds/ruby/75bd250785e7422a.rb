      File.umask.should == 0
      File.umask(022).should == 0
      File.umask(044).should == 0
