    proc {|x| }.parameters(lambda: true).first.first.should == :req
    proc {|y,*x| }.parameters(lambda: true).first.first.should == :req
