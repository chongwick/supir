    r = {}
    h = { a: 1, b: 2, c: 3, d: 5 }
    h.each_pair { |k,v| r[k.to_s] = v.to_s }.should.equal?(h)
    r.should == { "a" => "1", "b" => "2", "c" => "3", "d" => "5" }
