    some_lambda = -> {}
    some_lambda.lambda?.should == true
    l = proc(&some_lambda)
    l.should.equal?(some_lambda)
    l.lambda?.should == true
