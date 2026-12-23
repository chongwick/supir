      p = proc { |a:, **kw| [a, kw] }
      -> { p.call() }.should.raise(ArgumentError)
