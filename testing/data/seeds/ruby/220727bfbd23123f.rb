      -> {
        eval <<~RUBY
          case {a: 1}
          in {"a" => 1}
          end
        RUBY
      }.should.raise(SyntaxError, /unexpected|expected a label as the key in the hash pattern/)
