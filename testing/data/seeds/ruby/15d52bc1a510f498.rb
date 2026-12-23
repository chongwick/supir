    "wawa".to_enum(:scan, /./).map {|o| $& }.should == ["w", "a", "w", "a"]
    a = []
    "wawa".to_enum(:scan, /./).each {|o| a << $& }
    a.should == ["w", "a", "w", "a"]
