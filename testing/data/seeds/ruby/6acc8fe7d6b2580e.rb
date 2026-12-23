    File.fnmatch('*a', 'aa', File::FNM_PATHNAME).should == true
    File.fnmatch('a*', 'aa', File::FNM_PATHNAME).should == true
    File.fnmatch('a*', 'aaa', File::FNM_PATHNAME).should == true
    File.fnmatch('*a', 'aaa', File::FNM_PATHNAME).should == true
