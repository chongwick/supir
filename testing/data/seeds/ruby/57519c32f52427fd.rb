    catch(:what) do
      t = Thread.new {
        -> {
          throw :what
        }.should.raise(UncaughtThrowError)
      }
      t.join
    end
