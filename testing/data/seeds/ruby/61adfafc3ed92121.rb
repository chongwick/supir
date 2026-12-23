    Complex(1, 2).hash.should_not == Complex(1, 1).hash
    Complex(2, 1).hash.should_not == Complex(1, 1).hash

    Complex(1, 2).hash.should_not == Complex(2, 1).hash
