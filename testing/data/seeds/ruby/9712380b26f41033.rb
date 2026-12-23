    base_size = 100
    enum = Enumerator.new(-> { base_size + 1 }) {}
    base_size = 200
    enum.size.should == 201
    base_size = 300
    enum.size.should == 301
