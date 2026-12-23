    def foo(obj, width=obj.length)
      width
    end
    foo('abcde').should == 5
