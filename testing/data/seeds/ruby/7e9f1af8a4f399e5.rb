    m = Module.new

    begin
      m.foo
    rescue NoMethodError => error
      error.message.should =~ /\Aundefined method [`']foo' for module #<Module:0x\h+>\Z/
    end
