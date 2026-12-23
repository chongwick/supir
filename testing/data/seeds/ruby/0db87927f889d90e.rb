    mod = Module.new do
      def self.foo
        using Module.new {}
      end
    end

    -> {
      mod.foo
    }.should.raise(RuntimeError, /Module#using is not permitted in methods/)
