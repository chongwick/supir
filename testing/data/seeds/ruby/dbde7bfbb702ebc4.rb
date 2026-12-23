    assert_raise(ArgumentError, %r%unknown unpack directive '\*' in '\*U'$%) do
      assert_equal [0], "\000".unpack("*U")
    end
