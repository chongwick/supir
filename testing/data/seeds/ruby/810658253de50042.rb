def m(x,&block) mm(x,&block) end
                           def mm(x) yield 1 end
                           m(7) {|a| a }
