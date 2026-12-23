    -> {
      begin
        raise "from block"
      rescue (raise "from rescue expression")
      end
    }.should.raise(RuntimeError, "from rescue expression") { |e|
      e.cause.message.should == "from block"
    }
