        nil.should_receive(:to_a).and_return([])

        (*a = *nil).should == []
        a.should == []
