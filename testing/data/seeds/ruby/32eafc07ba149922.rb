    assert_raise(ArgumentError, %r%unknown pack directive '\*' in '\*U'$%) do
      assert_equal "\000", [0].pack("*U")
    end
