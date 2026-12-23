    1.step(10).last.should == 10
    (1..10).step.last.should == 10
    (1...10).step(4).last.should == 9
