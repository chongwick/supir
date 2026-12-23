    value = -Complex(Float::INFINITY, 42)
    value.should_not.finite?
