    File.fnmatch('[\?]', '?').should == true
    File.fnmatch('[\*]', '*').should == true
