    a = "hello"
    a.gsub!(/[aeiou]/) { '*' }.should.equal?(a)
    a.should == "h*ll*"
