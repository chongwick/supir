    -> { eval "[1].each {|foo; bar=1| }" }.should.raise(SyntaxError)
    -> do
      eval "[1].each {|foo, bar; glark, fnord=:fnord| }"
    end.should.raise(SyntaxError)
