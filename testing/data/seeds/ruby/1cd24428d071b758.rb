      def foo(a, b, c, **hsh)
        hsh[:key]
      end

      -> {
        foo(1, 2, 3, { key: 42 })
      }.should.raise(ArgumentError, 'wrong number of arguments (given 4, expected 3)')
