 class C; def m(x,a=7) a end end;
                            C.new.send(:m,7,1)
