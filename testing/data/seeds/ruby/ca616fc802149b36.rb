 class C; def m() 1 end; private :m end
                            C.new.send(:m)
