        enum = Enumerator.produce(0, size: 10) { |n| n + 1 }

        enum.size.should == 10
        enum.take(5).should == [0, 1, 2, 3, 4]
