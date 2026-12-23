    File.split("/foo/bar/baz.rb").should == ["/foo/bar", "baz.rb"]
    File.split("C:/foo/bar/baz.rb").should == ["C:/foo/bar", "baz.rb"]
