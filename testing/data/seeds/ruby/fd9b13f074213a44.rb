    begin
      false.foo
    rescue NoMethodError => error
      error.message.should =~ /\Aundefined method [`']foo' for false\Z/
    end
