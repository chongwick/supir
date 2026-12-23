begin
    f1 = File.open(__FILE__, "rb:UTF-16LE")
    f2 = File.open(__FILE__, "r:UTF-8")
    f1.reopen(f2)
    assert_equal(Encoding::UTF_8, f1.external_encoding)
  ensure
    f2.close
    f1.close
end
