    Random.new(42).rand(0.0...100.0).should == 37.454011884736246
    Random.new(42).rand(-100.0...0.0).should == -62.545988115263754
