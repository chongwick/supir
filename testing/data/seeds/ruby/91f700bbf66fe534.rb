 class C; end
                            class A; end
                            begin class C < A; end; rescue TypeError; 1 end
