    File.fnmatch('c*', 'cats').should == true
    File.fnmatch('c*t', 'c/a/b/t').should == true
