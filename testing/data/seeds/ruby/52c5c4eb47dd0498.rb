    method = "hello".method(:size)
    passed_prc = Proc.new(&method)
    prc = Proc.new(&passed_prc)

    prc.should.equal?(passed_prc)
    prc.call.should == 5
