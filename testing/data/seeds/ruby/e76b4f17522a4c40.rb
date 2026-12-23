        enum = Enumerator.produce(0, size: -> { 5 * 5 }) { |n| n + 1 }

        enum.size.should == 25
        enum.take(5).should == [0, 1, 2, 3, 4]
