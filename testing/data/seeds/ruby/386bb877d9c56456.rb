    [].fill() {|i|}.should == []
    [].fill(1) {|i|}.should == []
    [].fill(1, 2) {|i|}.should == [nil, nil, nil]
    -> { [].fill(1, 2, true) {|i|} }.should.raise(ArgumentError)
