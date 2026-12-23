    File.fnmatch('c?t', 'cat').should == true
    File.fnmatch('c??t', 'cat').should == false
