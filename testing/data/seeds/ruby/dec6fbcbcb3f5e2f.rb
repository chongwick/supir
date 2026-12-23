 Object.__send__(:remove_const, :NilClass)
                            GC.start
                            nil.inspect
