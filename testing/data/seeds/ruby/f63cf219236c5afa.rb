    pattern = '*/*'
    File.fnmatch(pattern, 'dave/.profile', File::FNM_PATHNAME).should == false

    pattern = '**/foo'
    File.fnmatch(pattern, 'a/.b/c/foo', File::FNM_PATHNAME).should == false
