 Object.__send__(:remove_const, :TrueClass)
                            GC.start
                            true.inspect
