      def m(**kw) kw; end

      h = nil
      -> { m(a: 1, **h) }.should.raise(TypeError, "no implicit conversion of nil into Hash")
      -> { m(a: 1, **nil) }.should.raise(TypeError, "no implicit conversion of nil into Hash")
