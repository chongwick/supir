    mod = Module.new
    def mod.hello
    end
    mod.dup.method(:hello).inspect.should =~ /Module.*hello/
