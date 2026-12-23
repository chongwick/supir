    File.fnmatch('.*', '.directory/nondotfile', File::FNM_PATHNAME).should == false
    File.fnmatch('.*', '.directory/.profile', File::FNM_PATHNAME).should == false
    File.fnmatch('.*', 'foo/.directory/nondotfile', File::FNM_PATHNAME).should == false
    File.fnmatch('.*', 'foo/.directory/.profile', File::FNM_PATHNAME).should == false
    File.fnmatch('**/.dotfile', '.dotsubdir/.dotfile', File::FNM_PATHNAME).should == false
