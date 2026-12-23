      File.umask(022)
      File.umask(006).should == 022
      File.umask.should == 006
