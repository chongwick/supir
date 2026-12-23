    ec = Encoding::Converter.allocate
    sname = Object.new
    sname.define_singleton_method(:to_str) do
      ec.send(:initialize, "UTF-8", "EUC-JP")
      "UTF-8"
    end
    assert_raise_with_message(TypeError, "already initialized") {
      ec.send(:initialize, sname, "ISO-8859-1")
    }
    assert_equal(Encoding::EUC_JP, ec.destination_encoding)
    assert_equal("\xA4\xA2".force_encoding("EUC-JP"), ec.convert("\u3042"))
