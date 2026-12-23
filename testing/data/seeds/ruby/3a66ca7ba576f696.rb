    proc {|x|}.parameters(lambda: nil).first.first.should == :opt
    -> x { }.parameters(lambda: nil).first.first.should == :req
