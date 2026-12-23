 class C
                              def m() mm() end
                              def mm() 1 end
                              private :mm
                            end
                            C.new.m
