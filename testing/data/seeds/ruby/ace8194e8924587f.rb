      str = "aaa bbb ccc"
      -> { str[/a (bbb) c/,  2] = "ddd" }.should.raise(IndexError)
      -> { str[/a (bbb) c/, -2] = "ddd" }.should.raise(IndexError)
