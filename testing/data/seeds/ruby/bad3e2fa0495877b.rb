 class C
                              def a() 1 end
                              alias :m :a
                            end
                            C.new.m
