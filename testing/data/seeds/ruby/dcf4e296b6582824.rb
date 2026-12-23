    File.fnmatch('./*', '.', File::FNM_PATHNAME).should == false
    File.fnmatch('./*', './', File::FNM_PATHNAME).should == true
    File.fnmatch('./*/', './', File::FNM_PATHNAME).should == false
    File.fnmatch('./**', './', File::FNM_PATHNAME).should == true
    File.fnmatch('./**/', './', File::FNM_PATHNAME).should == true
    File.fnmatch('./*', '.', File::FNM_PATHNAME | File::FNM_DOTMATCH).should == false
    File.fnmatch('./*', './', File::FNM_PATHNAME | File::FNM_DOTMATCH).should == true
    File.fnmatch('./*/', './', File::FNM_PATHNAME | File::FNM_DOTMATCH).should == false
    File.fnmatch('./**', './', File::FNM_PATHNAME | File::FNM_DOTMATCH).should == true
    File.fnmatch('./**/', './', File::FNM_PATHNAME | File::FNM_DOTMATCH).should == true
