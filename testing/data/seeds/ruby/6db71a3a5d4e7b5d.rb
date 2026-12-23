    enum = Enumerator.produce(0) { |prev| prev + 1 }

    enum.size.should == Float::INFINITY
    enum.take(5).should == [0, 1, 2, 3, 4]
