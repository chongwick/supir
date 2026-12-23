 class C
                              def method_missing(mid, *args) yield 1 end
                            end
                            C.new.m {|a| a }
