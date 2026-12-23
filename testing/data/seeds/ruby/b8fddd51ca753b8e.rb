    def eval_return(n)
      eval("return n*2")
    end
    -> { eval_return(3) }.call.should == 6
