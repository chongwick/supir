    a = "hello"
    a.delete!("aeiou", "^e").should.equal?(a)
    a.should == "hell"
