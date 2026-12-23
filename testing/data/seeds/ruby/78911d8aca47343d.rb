    s1 = ["colors", "red", "blue", "green"]
    s2 = [:letters, "a", "b", "c"]
    s3 = [4]
    s4 = ["colors", "cyan", "yellow", "magenta"]
    s5 = [:letters, "a", "i", "u"]
    s_nil = [nil, nil]
    a = [s1, s2, s3, s4, s5, s_nil]
    a.assoc(s1.first).should.equal?(s1)
    a.assoc(s2.first).should.equal?(s2)
    a.assoc(s3.first).should.equal?(s3)
    a.assoc(s4.first).should.equal?(s1)
    a.assoc(s5.first).should.equal?(s2)
    a.assoc(s_nil.first).should.equal?(s_nil)
    a.assoc(4).should.equal?(s3)
    a.assoc("key not in array").should == nil
