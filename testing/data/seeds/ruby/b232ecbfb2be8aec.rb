    exc = SignalException.new(Signal.list["INT"], "name")
    exc.signo.should == Signal.list["INT"]
    exc.signm.should == "name"
    exc.message.should == "name"
