    aseq = (1..10) % 2
    aseq.class.should == Enumerator::ArithmeticSequence
    aseq.begin.should == 1
    aseq.end.should == 10
    aseq.step.should == 2
    aseq.to_a.should == [1, 3, 5, 7, 9]
