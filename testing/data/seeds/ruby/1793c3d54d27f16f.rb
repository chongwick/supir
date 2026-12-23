      -> {
        eval <<~RUBY
        def m
          a = if rand
            return
          else
            return
          end
          a
        end
        RUBY
      }.should.raise(SyntaxError, /void value expression/)
