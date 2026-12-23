    files = '**/*.rb'
    flags = File::FNM_PATHNAME

    File.fnmatch(files, 'main.rb',               flags).should == true
    File.fnmatch(files, 'one/two/three/main.rb', flags).should == true
    File.fnmatch(files, './main.rb',             flags).should == false

    flags = File::FNM_PATHNAME | File::FNM_DOTMATCH

    File.fnmatch(files, './main.rb',        flags).should == true
    File.fnmatch(files, 'one/two/.main.rb', flags).should == true

    File.fnmatch("**/best/*", 'lib/my/best/song.rb').should == true
