 class C
                              def a() 1 end
                              alias m a
                              undef a
                            end
                            C.new.m
