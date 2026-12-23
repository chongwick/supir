    ec = Encoding::Converter.allocate
    convpath = Object.new
    convpath.define_singleton_method(:to_ary) do
      ec.send(:initialize, "UTF-8", "EUC-JP")
      [["UTF-8", "ISO-8859-1"]]
    end
    assert_raise_with_message(TypeError, "already initialized") {
      ec.send(:initialize, convpath)
    }
    assert_equal(Encoding::EUC_JP, ec.destination_encoding)
