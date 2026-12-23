    Dir.exist?("/path/to/non/existent/dir")
    $!.should == nil
