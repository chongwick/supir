    ENV.should.has_key?("FOO")
    pair = ENV.shift
    pair.should == ["FOO", "BAR"]
    ENV.should_not.has_key?("FOO")
