    File.fnmatch('nested/**/*', 'nested/subdir', File::FNM_PATHNAME).should == true
    File.fnmatch('nested/**/*', 'nested/subdir/file', File::FNM_PATHNAME).should == true
    File.fnmatch('nested/**/*', 'nested/.dotsubdir', File::FNM_PATHNAME | File::FNM_DOTMATCH).should == true
    File.fnmatch('nested/**/*', 'nested/.dotsubir/.dotfile', File::FNM_PATHNAME | File::FNM_DOTMATCH).should == true
