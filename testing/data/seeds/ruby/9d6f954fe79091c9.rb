    File.open(File::NULL) do |f|
      f.set_encoding('binary')
      assert_equal(Encoding::ASCII_8BIT, f.external_encoding)
    end

    File.open(File::NULL) do |f|
      f.set_encoding(Encoding.find('binary'))
      assert_equal(Encoding::ASCII_8BIT, f.external_encoding)
    end

    File.open(File::NULL) do |f|
      f.set_encoding('binary:utf-8')
      assert_equal(nil, f.internal_encoding)
      assert_equal(Encoding::ASCII_8BIT, f.external_encoding)
    end

    File.open(File::NULL) do |f|
      f.set_encoding('binary', 'utf-8')
      assert_equal(nil, f.internal_encoding)
      assert_equal(Encoding::ASCII_8BIT, f.external_encoding)
    end

    File.open(File::NULL) do |f|
      f.set_encoding(Encoding.find('binary'), Encoding.find('utf-8'))
      assert_equal(nil, f.internal_encoding)
      assert_equal(Encoding::ASCII_8BIT, f.external_encoding)
    end

    File.open(File::NULL) do |f|
      f.set_encoding('binary', Encoding.find('utf-8'))
      assert_equal(nil, f.internal_encoding)
      assert_equal(Encoding::ASCII_8BIT, f.external_encoding)
    end

    File.open(File::NULL) do |f|
      f.set_encoding(Encoding.find('binary'), 'utf-8')
      assert_equal(nil, f.internal_encoding)
      assert_equal(Encoding::ASCII_8BIT, f.external_encoding)
    end

    File.open(File::NULL) do |f|
      f.set_encoding('iso-8859-1:utf-8')
      assert_equal(Encoding::UTF_8, f.internal_encoding)
      assert_equal(Encoding::ISO_8859_1, f.external_encoding)
    end

    File.open(File::NULL) do |f|
      f.set_encoding('iso-8859-1', 'utf-8')
      assert_equal(Encoding::UTF_8, f.internal_encoding)
      assert_equal(Encoding::ISO_8859_1, f.external_encoding)
    end

    File.open(File::NULL) do |f|
      f.set_encoding(Encoding.find('iso-8859-1'), Encoding.find('utf-8'))
      assert_equal(Encoding::UTF_8, f.internal_encoding)
      assert_equal(Encoding::ISO_8859_1, f.external_encoding)
    end

    File.open(File::NULL) do |f|
      f.set_encoding('iso-8859-1', Encoding.find('utf-8'))
      assert_equal(Encoding::UTF_8, f.internal_encoding)
      assert_equal(Encoding::ISO_8859_1, f.external_encoding)
    end

    File.open(File::NULL) do |f|
      f.set_encoding(Encoding.find('iso-8859-1'), 'utf-8')
      assert_equal(Encoding::UTF_8, f.internal_encoding)
      assert_equal(Encoding::ISO_8859_1, f.external_encoding)
    end
