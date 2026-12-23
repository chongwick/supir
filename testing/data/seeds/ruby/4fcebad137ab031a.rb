        enum = Enumerator.produce(0, size: nil) { |n| n + 1 }

        enum.size.should == nil
        enum.take(5).should == [0, 1, 2, 3, 4]
