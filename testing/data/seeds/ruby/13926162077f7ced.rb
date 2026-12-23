    assert_raise(Encoding::CompatibilityError) do
      ["foo"].pack("u".encode("UTF-32BE"))
    end

    assert_raise(Encoding::CompatibilityError) do
      "foo".unpack("C".encode("UTF-32BE"))
    end

    assert_raise(Encoding::CompatibilityError) do
      "foo".unpack1("C".encode("UTF-32BE"))
    end
