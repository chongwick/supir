begin
      external = Encoding.default_external

      Encoding.default_external = Encoding::ASCII
      utf8_ascii_hash = '{"\\u3042": 1}'
      eval(utf8_ascii_hash).inspect.should == utf8_ascii_hash

      Encoding.default_external = Encoding::UTF_8
      utf8_hash = "{\u3042: 1}"
      eval(utf8_hash).inspect.should == utf8_hash

      Encoding.default_external = Encoding::Windows_31J
      sjis_hash = "{\x87]: 1}".dup.force_encoding('sjis')
      eval(sjis_hash).inspect.should == sjis_hash
    ensure
      Encoding.default_external = external
end
