    File.fnmatch('?', '/', File::FNM_PATHNAME).should == false
    File.fnmatch('*', '/', File::FNM_PATHNAME).should == false
