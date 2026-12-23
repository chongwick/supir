    enum = [1, 2, 3].lazy

    enum.class.should == Enumerator::Lazy
    enum.eager.class.should == Enumerator
