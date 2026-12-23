    (0..1).hash.should == (0..1).hash
    (0...10).hash.should == (0...10).hash
    (0..10).hash.should_not == (0...10).hash
