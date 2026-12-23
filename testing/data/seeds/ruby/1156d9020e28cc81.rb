    files = '**/*.rb'
    File.fnmatch(files, 'main.rb').should == false
    File.fnmatch(files, './main.rb').should == false
    File.fnmatch(files, 'lib/song.rb').should == true
    File.fnmatch('**.rb', 'main.rb').should == true
    File.fnmatch('**.rb', './main.rb').should == false
    File.fnmatch('**.rb', 'lib/song.rb').should == true
    File.fnmatch('*',     'dave/.profile').should == true
