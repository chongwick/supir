    input  = 'foo'.freeze
    output = +input

    output.should_not.frozen?
    output.should == 'foo'

    output << 'bar'
    output.should == 'foobar'
