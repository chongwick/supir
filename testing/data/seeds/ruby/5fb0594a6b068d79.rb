    begin
      nil.foo
    rescue NoMethodError => error
      error.message.should =~ /\Aundefined method [`']foo' for nil\Z/
    end
