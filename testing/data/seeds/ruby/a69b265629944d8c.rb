    File.fnmatch('.*', '.profile').should == true
    File.fnmatch('.*', '.profile', File::FNM_PATHNAME).should == true
    File.fnmatch(".*file", "nondotfile").should == false
    File.fnmatch(".*file", "nondotfile", File::FNM_PATHNAME).should == false
