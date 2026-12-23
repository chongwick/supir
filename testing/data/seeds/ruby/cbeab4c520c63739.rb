    mod = Module.new { def self.name; "MyModule"; end }

    begin
      mod.foo
    rescue NoMethodError => error
      error.message.should =~ /\Aundefined method [`']foo' for module MyModule\Z/
    end
