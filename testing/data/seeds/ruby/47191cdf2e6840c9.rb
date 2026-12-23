      File.absolute_path?("C:\\foo\\bar").should == false
      File.absolute_path?("C:/foo/bar").should == false
      File.absolute_path?("/foo/bar\\baz").should == true
