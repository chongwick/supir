    begin
      true.foo
    rescue NoMethodError => error
      error.message.should =~ /\Aundefined method [`']foo' for true\Z/
    end
