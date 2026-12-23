    File.fnmatch('\a', '\a', File::FNM_NOESCAPE).should == true
    File.fnmatch('\a', 'a', File::FNM_NOESCAPE).should == false
    File.fnmatch('\[foo\]\[bar\]', '[foo][bar]', File::FNM_NOESCAPE).should == false
