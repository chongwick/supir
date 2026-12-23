    p = Proc.new {}
    p2 = Proc.new(&p)
    p.should.equal? p2
    p.should == p2
