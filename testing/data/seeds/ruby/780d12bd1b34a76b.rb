      -> do
        eval <<-CODE
          def test
            B = 1
          end
        CODE
      end.should.raise(SyntaxError, /dynamic constant assignment/)
