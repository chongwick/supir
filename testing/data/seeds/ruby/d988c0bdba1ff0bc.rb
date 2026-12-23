    input = String.new("foo")
    output = +input

    output.should.equal?(input)

    input << "bar"
    output.should == "foobar"
