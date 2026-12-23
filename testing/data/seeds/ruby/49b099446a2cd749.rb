    a = "hello"
    b = a.sub(/w.*$/, "*")

    b.should_not.equal?(a)
    b.should == "hello"
