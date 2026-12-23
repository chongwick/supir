    File.fnmatch('\a', 'a').should == true
    File.fnmatch('this\b', 'thisb').should == true
