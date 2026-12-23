    def foo(a, b = 2)
      [a,b]
    end
    -> { foo }.should.raise(ArgumentError, 'wrong number of arguments (given 0, expected 1..2)')
    foo(1).should == [1, 2]
