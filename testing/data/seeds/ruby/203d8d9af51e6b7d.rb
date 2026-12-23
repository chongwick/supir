      e = nil
      e.should_not_receive(:to_a)
      [*e].should == []
