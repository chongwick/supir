    pattern = '*/*'
    File.fnmatch(pattern, 'dave/.profile', File::FNM_PATHNAME | File::FNM_DOTMATCH).should == true

    pattern = '**/foo'
    File.fnmatch(pattern, 'a/b/c/foo', File::FNM_PATHNAME).should == true
    File.fnmatch(pattern, '/a/b/c/foo', File::FNM_PATHNAME).should == true
    File.fnmatch(pattern, 'c:/a/b/c/foo', File::FNM_PATHNAME).should == true
    File.fnmatch(pattern, 'a/.b/c/foo', File::FNM_PATHNAME | File::FNM_DOTMATCH).should == true
