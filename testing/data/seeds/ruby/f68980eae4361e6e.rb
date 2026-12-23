    File.fnmatch('\?', '?').should == true
    File.fnmatch('\?', 'a').should == false

    File.fnmatch('\*', '*').should == true
    File.fnmatch('\*', 'a').should == false
