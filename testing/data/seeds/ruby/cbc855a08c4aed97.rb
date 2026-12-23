    File.fnmatch('*', '.profile', File::FNM_DOTMATCH).should == true
    File.fnmatch('*', 'home/.profile', File::FNM_DOTMATCH).should == true
