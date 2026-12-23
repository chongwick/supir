    File.should_not.fnmatch('*', '.profile')
    File.should.fnmatch('*', 'home/.profile')
    File.should.fnmatch('*/*', 'home/.profile')
    File.should_not.fnmatch('*/*', 'dave/.profile', File::FNM_PATHNAME)
