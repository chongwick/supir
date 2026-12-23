 class C; def m(*a) a end end;
                            C.new.send(:m,1,2).inspect
