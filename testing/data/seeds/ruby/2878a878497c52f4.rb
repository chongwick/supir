    a = [1, 2]
    a.should_not_receive(:to_ary)
    [].send(:initialize, a).should == a
