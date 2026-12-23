    -> { eval "[1].each {|foo; *bar| }" }.should.raise(SyntaxError)
    -> do
      eval "[1].each {|foo, bar; glark, *fnord| }"
    end.should.raise(SyntaxError)
