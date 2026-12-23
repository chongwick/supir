    File.split("/foo/bar/baz").should == ["/foo/bar", "baz"]
    File.split("C:/foo/bar/baz").should == ["C:/foo/bar", "baz"]
