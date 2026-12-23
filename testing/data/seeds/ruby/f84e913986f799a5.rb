    input  = 'foo'
    output = -input

    output.should.frozen?
    output.should_not.equal?(input)
    output.should == 'foo'
