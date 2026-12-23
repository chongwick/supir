    exc = SignalException.new("INT")
    exc.signo.should == Signal.list["INT"]
    exc.signm.should == "SIGINT"
    exc.message.should == "SIGINT"
