      File.absolute_path?("C:\\foo\\bar").should == true
      File.absolute_path?("C:/foo/bar").should == true
      File.absolute_path?("/foo/bar\\baz").should == false
