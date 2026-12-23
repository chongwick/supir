    -> do
      eval <<-CODE
        def test
          ἍBB = 1
        end
      CODE
    end.should.raise(SyntaxError, /dynamic constant assignment/)
