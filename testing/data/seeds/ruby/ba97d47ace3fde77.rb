    str = +"foo"
    h = Hash.new(str)
    a = h[:a]
    b = h[:b]
    a << "bar"

    a.should.equal?(b)
    a.should == "foobar"
    b.should == "foobar"
