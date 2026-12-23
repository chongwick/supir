    (2*1/2).should == (2*1)/2
    # TODO: Make these specs not rely on specific behaviour / result values
    # by using mocks.
    (2*1/2).should_not == 2*(1/2)

    (10/7/5).should == (10/7)/5
    (10/7/5).should_not == 10/(7/5)

    (101 % 55 % 7).should == (101 % 55) % 7
    (101 % 55 % 7).should_not == 101 % (55 % 7)

    (50*20/7%42).should == ((50*20)/7)%42
    (50*20/7%42).should_not == 50*(20/(7%42))
