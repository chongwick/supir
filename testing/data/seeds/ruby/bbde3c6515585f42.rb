 class C
                              def m() end
                              undef m
                            end
                            begin C.new.m; rescue NoMethodError; 1 end
