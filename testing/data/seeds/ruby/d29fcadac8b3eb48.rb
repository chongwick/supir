    e = RuntimeError.new
    e2 = e.exception("message")
    e2.should.instance_of?(RuntimeError)
    e2.message.should == "message"
