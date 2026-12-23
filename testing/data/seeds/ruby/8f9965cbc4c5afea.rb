    file = rand.to_s + $$.to_s
    File.should_not.exist?(file)
    File.world_writable?(file).should == nil
