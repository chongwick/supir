    passed_prc = Proc.new(&:size)
    prc = Proc.new(&passed_prc)

    prc.should.equal?(passed_prc)
    prc.call("hello").should == 5
