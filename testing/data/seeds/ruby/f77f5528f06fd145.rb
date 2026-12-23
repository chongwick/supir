    File.fnmatch('[a-z]', 'D').should == false
    File.fnmatch('[^a-z]', 'D').should == true
    File.fnmatch('[A-Z]', 'd').should == false
    File.fnmatch('[^A-Z]', 'd').should == true
    File.fnmatch('[a-z]', 'D', File::FNM_CASEFOLD).should == true
