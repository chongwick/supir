      obj = Object.new
      def obj.foo; end
      -> {
        Marshal.dump(obj)
      }.should.raise(TypeError, "singleton can't be dumped")
