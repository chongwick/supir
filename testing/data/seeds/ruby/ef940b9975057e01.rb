        nil.should_not_receive(:to_a)

        (*a = *nil).should == []
        a.should == []
