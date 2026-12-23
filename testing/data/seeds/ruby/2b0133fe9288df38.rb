def m(&block) mm(&block) end
                           def mm() yield 1 end
                           m {|a| a }
