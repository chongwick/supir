    rescuer = [42]
    -> {
      begin
        raise "error"
      rescue *rescuer
      end
    }.should.raise(TypeError) { |e|
      e.message.should =~ /class or module required for rescue clause/
    }
