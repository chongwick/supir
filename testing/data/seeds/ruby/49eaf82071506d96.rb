    foobar = 100

    def foobar; 200; end

    foobar.should == 100
    foobar().should == 200
