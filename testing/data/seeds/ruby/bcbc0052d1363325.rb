    a = "hello"
    a.sub!(/[aeiou]/) { '*' }.should.equal?(a)
    a.should == "h*llo"
