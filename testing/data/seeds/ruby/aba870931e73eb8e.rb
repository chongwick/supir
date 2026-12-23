    -> {
      begin
        raise "from block"
      ensure
        raise "from ensure"
      end
    }.should.raise(RuntimeError, "from ensure") { |e|
      e.cause.message.should == "from block"
    }
