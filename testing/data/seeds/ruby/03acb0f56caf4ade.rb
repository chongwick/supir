    def foo(a, b = 2, *c)
      [a,b,c]
    end
    -> { foo }.should.raise(ArgumentError, 'wrong number of arguments (given 0, expected 1+)')
    foo(1).should == [1,2,[]]
