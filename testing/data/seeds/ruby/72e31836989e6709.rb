 class A; end
                            class A::B; end
                            class A::B2 < A::B; end
                            A::B2.class
