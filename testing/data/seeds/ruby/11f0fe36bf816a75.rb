class C; def m() 7 end; end
                           obj = C.new
                           def obj.m() 1 end
                           obj.m
