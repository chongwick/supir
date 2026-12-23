    proc {|x| }.parameters(lambda: 123).first.first.should == :req
    -> x { }.parameters(lambda: 123).first.first.should == :req
