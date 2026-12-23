    -> do
      [1, 2].send :initialize, 1, 'x', true
    end.should.raise(ArgumentError)
    -> do
      [1, 2].send(:initialize, 1, 'x', true) {}
    end.should.raise(ArgumentError)
