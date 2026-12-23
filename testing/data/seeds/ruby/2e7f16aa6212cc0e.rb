    ohm = "\u2126"
    -> {
      ohm.unicode_normalize!(:invalid_form)
    }.should.raise(ArgumentError)
