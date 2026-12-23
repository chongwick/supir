    passed_prc = Proc.new { "hello".size }
    prc = Proc.new(&passed_prc)

    prc.should.equal?(passed_prc)
    prc.call.should == 5
