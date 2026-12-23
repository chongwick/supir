    File.extname("foo.rb").frozen?.should == false
    File.extname("/foo/bar.rb").frozen?.should == false
    File.extname("/foo.rb/bar.c").frozen?.should == false
    File.extname("bar").frozen?.should == false
    File.extname(".bashrc").frozen?.should == false
    File.extname("/foo.bar/baz").frozen?.should == false
    File.extname(".app.conf").frozen?.should == false
