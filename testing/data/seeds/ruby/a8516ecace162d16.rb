    string = +"Hello"
    string.should_not_receive(:to_s)
    string2 = String(string)
    string.should.equal?(string2)
