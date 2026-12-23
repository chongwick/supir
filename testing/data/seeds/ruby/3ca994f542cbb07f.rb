    0.send(:-@).should == 0
    100.send(:-@).should == -100
    -100.send(:-@).should == 100
